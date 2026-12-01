import unittest

from contact_sheet import build_filter, compare_tiles, frame_indices


class ContactSheetTests(unittest.TestCase):
    def test_frame_indices_use_nearest_frame_and_reject_negative_times(self):
        self.assertEqual(frame_indices([0.0, 1.0, 2.02], fps=30), [0, 30, 61])
        with self.assertRaisesRegex(ValueError, "non-negative"):
            frame_indices([-0.1], fps=30)

    def test_filter_selects_exact_frames_and_builds_three_column_tiles(self):
        graph = build_filter([24, 1800], columns=3)

        self.assertIn(r"select=eq(n\,24)+eq(n\,1800)", graph)
        self.assertIn("scale=480:270", graph)
        self.assertIn("drawtext=", graph)
        self.assertIn("tile=3x1", graph)

    def test_compare_tiles_reports_the_first_mismatched_tile(self):
        tile = bytes([10, 20, 30])
        sheet = tile + tile + bytes([99])
        tiles = [tile, tile, bytes([11, 20, 30])]

        result = compare_tiles(sheet, tiles, columns=2, tile_width=1, tile_height=1)

        self.assertEqual(result["matched"], 2)
        self.assertEqual(result["total"], 3)
        self.assertEqual(result["mismatches"][0]["index"], 2)

    def test_compare_tiles_crops_each_row_without_reading_neighbor_tiles(self):
        def tile(value):
            return bytes([value]) * 4 * 3

        a, b, c, d = tile(10), tile(20), tile(30), tile(40)
        tiles = [a, b, c, d]
        row = lambda left, right: left[:6] + right[:6] + left[6:] + right[6:]
        sheet = row(a, b) + row(c, d)

        result = compare_tiles(sheet, tiles, columns=2, tile_width=2, tile_height=2)

        self.assertEqual(result, {"matched": 4, "total": 4, "mismatches": []})


if __name__ == "__main__":
    unittest.main()
