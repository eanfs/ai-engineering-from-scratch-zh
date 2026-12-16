"""Episode-owned deterministic checks; course source stays read-only."""
import importlib.util, json
from pathlib import Path
import numpy as np
root=Path(__file__).resolve().parents[5]
source=root/'phases/07-transformers-deep-dive/02-self-attention-from-scratch/code/self_attention.py'
spec=importlib.util.spec_from_file_location('lesson_attention',source)
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
X=np.random.default_rng(42).normal(0,1,(6,16));a=m.SelfAttention(16,8,8,seed=42)
y,w=a.forward(X)
assert y.shape==(6,8) and np.allclose(w.sum(-1),1)
q,k,v=X@a.Wq,X@a.Wk,X@a.Wv
scores=q@k.T/np.sqrt(8)
future=np.triu(np.ones((6,6),dtype=bool),k=1)
causal=m.softmax(np.where(future,-np.inf,scores))
assert np.all(causal[future]==0) and np.allclose(causal.sum(-1),1)
assert np.isfinite(causal@v).all() and causal[0,0]==1
multi,heads=m.MultiHeadSelfAttention(16,2).forward(X)
assert multi.shape==(6,16) and len(heads)==2
assert np.allclose(m.softmax(np.array([2.,1.,.1])),m.softmax(np.array([1002.,1001.,1000.1])))
print(json.dumps(dict(passed=True,single_output_shape=list(y.shape),multi_output_shape=list(multi.shape),weights=w.tolist(),row_sums=w.sum(-1).tolist(),causal_future_max=float(causal[future].max()),causal_first_row=causal[0].tolist(),note='Causal mask is an episode extension, not part of original course script.'),indent=2))
