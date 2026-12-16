"""Keep startup allocations off the shared GPU; retain upstream originals."""
from pathlib import Path
root=Path('/home/project/cosyvoice3/src')
p=root/'cosyvoice/cli/model.py'
s=p.read_text();backup=p.with_suffix('.py.upstream')
if not backup.exists():backup.write_text(s)
s=s.replace('torch.load(llm_model, map_location=self.device, weights_only=True)','torch.load(llm_model, map_location="cpu", weights_only=True)').replace('torch.load(flow_model, map_location=self.device, weights_only=True)','torch.load(flow_model, map_location="cpu", weights_only=True)').replace('torch.load(hift_model, map_location=self.device, weights_only=True)','torch.load(hift_model, map_location="cpu", weights_only=True)')
s=s.replace('self.llm.to(self.device).eval()', 'self.llm.to(device=self.device, dtype=torch.float16 if self.fp16 else torch.float32).eval()').replace('self.flow.to(self.device).eval()', 'self.flow.to(device=self.device, dtype=torch.float16 if self.fp16 else torch.float32).eval()')
p.write_text(s)
p=root/'cosyvoice/cli/frontend.py';s=p.read_text();backup=p.with_suffix('.py.upstream')
if not backup.exists():backup.write_text(s)
s=s.replace('providers=["CUDAExecutionProvider" if torch.cuda.is_available() else\n                                                                                "CPUExecutionProvider"]','providers=["CPUExecutionProvider"]')
p.write_text(s)

p=root/'cosyvoice/cli/frontend.py';s=p.read_text()
s=s.replace('ZhNormalizer(remove_erhua=False)', 'ZhNormalizer(tagger_path="/home/project/cosyvoice3/wetext/zh/tn/tagger.fst", verbalizer_path="/home/project/cosyvoice3/wetext/zh/tn/verbalizer.fst", lang="zh")')
s=s.replace('EnNormalizer()', 'EnNormalizer(tagger_path="/home/project/cosyvoice3/wetext/en/tn/tagger.fst", verbalizer_path="/home/project/cosyvoice3/wetext/en/tn/verbalizer.fst", lang="en")')
p.write_text(s)
