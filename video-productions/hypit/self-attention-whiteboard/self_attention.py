"""教学用 NumPy 前向实现。随机初始化仅验证运算，不代表学到语义。"""
import numpy as np


def softmax(x):
    x = np.asarray(x, dtype=float)
    if np.any(np.all(np.isneginf(x), axis=-1)):
        raise ValueError('不能屏蔽一整行')
    z = x - np.max(x, axis=-1, keepdims=True)
    exp = np.exp(z)
    return exp / exp.sum(axis=-1, keepdims=True)


def attention(q, k, v, causal=False):
    scores = q @ np.swapaxes(k, -1, -2) / np.sqrt(q.shape[-1])
    if causal:
        allowed = np.arange(scores.shape[-1])[None, :] <= np.arange(scores.shape[-2])[:, None]
        scores = np.where(allowed, scores, -np.inf)
    weights = softmax(scores)
    return weights @ v, weights


class SelfAttention:
    def __init__(self, d_model=8, dk=4, dv=3, seed=42):
        rng = np.random.default_rng(seed)
        self.wq = rng.normal(size=(d_model, dk)) * np.sqrt(2 / (d_model + dk))
        self.wk = rng.normal(size=(d_model, dk)) * np.sqrt(2 / (d_model + dk))
        self.wv = rng.normal(size=(d_model, dv)) * np.sqrt(2 / (d_model + dv))

    def forward(self, x, causal=False):
        return attention(x @ self.wq, x @ self.wk, x @ self.wv, causal)


class MultiHeadAttention:
    def __init__(self, d_model=8, heads=2, seed=42):
        if heads < 1 or d_model < 1 or d_model % heads:
            raise ValueError('d_model 必须是 heads 的正整数倍')
        self.heads, self.dk = heads, d_model // heads
        rng = np.random.default_rng(seed)
        self.wq, self.wk, self.wv, self.wo = [rng.normal(size=(d_model, d_model)) / np.sqrt(d_model) for _ in range(4)]

    def forward(self, x, causal=False):
        # 本示例接口 x 为 (n, d_model)，拆头后为 (h, n, dk)。
        n, d = x.shape
        split = lambda a: a.reshape(n, self.heads, self.dk).transpose(1, 0, 2)
        out, weights = attention(split(x @ self.wq), split(x @ self.wk), split(x @ self.wv), causal)
        return out.transpose(1, 0, 2).reshape(n, d) @ self.wo, weights


if __name__ == '__main__':
    x = np.random.default_rng(7).normal(size=(4, 8))
    layer = SelfAttention()
    out, weights = layer.forward(x)
    assert out.shape == (4, 3)
    np.testing.assert_allclose(weights.sum(-1), 1)
    np.testing.assert_allclose(softmax([2, 1, 0]), [.6652409558, .2447284711, .0900305732])
    np.testing.assert_allclose(softmax([1002, 1001, 1000]), softmax([2, 1, 0]))
    masked, mw = layer.forward(x, causal=True)
    assert np.all(mw[np.triu_indices(4, 1)] == 0)
    changed = x.copy(); changed[3] += 100
    np.testing.assert_allclose(layer.forward(changed, causal=True)[0][:3], masked[:3])
    mha = MultiHeadAttention()
    multi, hw = mha.forward(x, causal=True)
    assert multi.shape == (4, 8) and hw.shape == (2, 4, 4)
    np.testing.assert_allclose(hw.sum(-1), 1)
    np.testing.assert_allclose(mha.forward(changed, causal=True)[0][:3], multi[:3])
    try: softmax([[-np.inf, -np.inf]])
    except ValueError: pass
    else: raise AssertionError('整行遮罩未被拒绝')
    print('数值稳定性、形状、逐行归一化、因果隔离、多头与全遮罩检查通过。')
    print('随机初始化注意力权重：\n', weights.round(3))
