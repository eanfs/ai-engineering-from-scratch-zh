"""Start the official Fish API without exposing the token in process arguments."""
import os,sys
from pathlib import Path
root=Path('/home/project/fish-speech-s2')
sys.path.insert(0,str(root/'src'))
os.chdir(root/'src')
import torch
import uvicorn
from tools.server.api_utils import parse_args
from tools.api_server import API
from multi_gpu import install
install()

torch.set_num_threads(8)
torch.set_num_interop_threads(2)
sys.argv=['fish-s2','--device','cuda:0','--half','--listen','172.16.12.182:8098','--workers','1','--max-text-length','600','--llama-checkpoint-path',str(root/'checkpoints/s2-pro'),'--decoder-checkpoint-path',str(root/'checkpoints/s2-pro/codec.pth')]
args=parse_args()
args.api_key=(root/'api-token').read_text().strip()
if not args.api_key:raise RuntimeError('Empty API credential')
uvicorn.run(API(args).app,host='172.16.12.182',port=8098,workers=1,access_log=False)
