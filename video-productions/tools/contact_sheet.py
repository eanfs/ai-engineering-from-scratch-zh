#!/usr/bin/env python3
"""Render and verify contact sheets from exact source-video frames."""

import argparse
import hashlib
import json
import math
import subprocess
from pathlib import Path


TILE_WIDTH = 480
TILE_HEIGHT = 270
FPS = 30
FONT_FILE = "/System/Library/Fonts/Supplemental/Arial.ttf"


def frame_indices(times, fps=FPS):
    if any(time < 0 for time in times):
        raise ValueError("Frame times must be non-negative")
    return [int(round(time * fps)) for time in times]


def frame_filter(indices):
    if not indices:
        raise ValueError("At least one frame is required")
    selection = "+".join(fr"eq(n\,{index})" for index in indices)
    return (
        f"select={selection},"
        f"scale={TILE_WIDTH}:{TILE_HEIGHT},"
        "format=rgb24,"
        f"drawtext=fontfile={FONT_FILE}:text='%{{pts\\:hms}}':"
        "x=12:y=10:fontsize=22:fontcolor=white:"
        "box=1:boxcolor=black@0.72:boxborderw=8"
    )


def build_filter(indices, columns):
    if columns < 1:
        raise ValueError("Columns must be positive")
    rows = math.ceil(len(indices) / columns)
    return f"{frame_filter(indices)},tile={columns}x{rows},format=rgb24"


def compare_tiles(sheet, tiles, columns, tile_width, tile_height):
    frame_size = tile_width * tile_height * 3
    mismatches = []
    matched = 0
    for index, tile in enumerate(tiles):
        expected = tile[:frame_size]
        x = (index % columns) * tile_width
        y = (index // columns) * tile_height
        row_width = columns * tile_width
        row_bytes = tile_width * 3
        actual = b"".join(
            sheet[(y + row) * row_width * 3 + x * 3:
                  (y + row) * row_width * 3 + x * 3 + row_bytes]
            for row in range(tile_height)
        )
        if len(expected) != frame_size or len(actual) != frame_size:
            mismatches.append({
                "index": index,
                "reason": "truncated",
                "expected_bytes": len(expected),
                "actual_bytes": len(actual),
            })
            continue
        if actual == expected:
            matched += 1
            continue
        differences = [
            abs(left - right)
            for left, right in zip(actual, expected)
            if left != right
        ]
        mismatches.append({
            "index": index,
            "reason": "pixel_mismatch",
            "differing_bytes": len(differences),
            "max_channel_delta": max(differences),
        })
    return {"matched": matched, "total": len(tiles), "mismatches": mismatches}


def run(command):
    result = subprocess.run(command, capture_output=True, check=False)
    if result.returncode:
        raise RuntimeError(result.stderr.decode("utf-8", errors="replace"))
    return result.stdout


def sha256(path):
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for block in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()


def render_sheet(source, output, times, columns, ffmpeg):
    indices = frame_indices(times)
    command = [
        ffmpeg, "-y", "-v", "error", "-i", str(source),
        "-vf", build_filter(indices, columns),
        "-frames:v", "1", "-update", "1", str(output),
    ]
    run(command)
    return indices


def verify_sheet(source, output, indices, columns, ffmpeg):
    selection = frame_filter(indices)
    tiles = run([
        ffmpeg, "-v", "error", "-i", str(source),
        "-vf", selection, "-fps_mode", "passthrough",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-",
    ])
    sheet = run([
        ffmpeg, "-v", "error", "-i", str(output),
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-",
    ])
    frame_size = TILE_WIDTH * TILE_HEIGHT * 3
    if len(tiles) != frame_size * len(indices):
        raise RuntimeError(
            f"Expected {len(indices)} selected frames, got {len(tiles) / frame_size:.2f}"
        )
    frames = [
        tiles[index * frame_size:(index + 1) * frame_size]
        for index in range(len(indices))
    ]
    return compare_tiles(sheet, frames, columns, TILE_WIDTH, TILE_HEIGHT)


def parse_times(value):
    return [float(item.strip()) for item in value.split(",") if item.strip()]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, type=Path)
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--times", required=True, type=parse_times)
    parser.add_argument("--columns", required=True, type=int)
    parser.add_argument("--ffmpeg", default="ffmpeg")
    parser.add_argument("--verify", action="store_true")
    args = parser.parse_args()

    args.output.parent.mkdir(parents=True, exist_ok=True)
    indices = render_sheet(args.input, args.output, args.times, args.columns, args.ffmpeg)
    result = {
        "source": str(args.input),
        "output": str(args.output),
        "times": args.times,
        "frame_indices": indices,
        "columns": args.columns,
        "tile_size": [TILE_WIDTH, TILE_HEIGHT],
        "output_bytes": args.output.stat().st_size,
        "output_sha256": sha256(args.output),
    }
    if args.verify:
        result["verification"] = verify_sheet(
            args.input, args.output, indices, args.columns, args.ffmpeg,
        )
    print(json.dumps(result, indent=2))
    if args.verify and result["verification"]["mismatches"]:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
