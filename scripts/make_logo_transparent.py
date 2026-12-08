from pathlib import Path

import numpy as np
from PIL import Image

path = Path(r"D:\islamforkids\src\assets\logo.png")
img = Image.open(path).convert("RGBA")
arr = np.array(img)
r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

# Near-black background -> transparent
near_black = (r <= 18) & (g <= 18) & (b <= 18)
arr[near_black, 3] = 0

# Soften dark desaturated fringes around the cutout
vmax = np.maximum(np.maximum(r, g), b).astype(np.int16)
vmin = np.minimum(np.minimum(r, g), b).astype(np.int16)
sat = vmax - vmin
soft = (r <= 35) & (g <= 35) & (b <= 35) & (arr[:, :, 3] > 0) & (sat <= 12)
fade = ((vmax[soft].astype(np.float32) - 18.0) / 17.0).clip(0, 1)
arr[soft, 3] = (arr[soft, 3].astype(np.float32) * fade).astype(np.uint8)

out = Image.fromarray(arr, "RGBA")

alpha = arr[:, :, 3]
ys, xs = np.where(alpha > 8)
if len(xs):
    pad = 8
    left = max(0, int(xs.min()) - pad)
    right = min(arr.shape[1], int(xs.max()) + pad + 1)
    top = max(0, int(ys.min()) - pad)
    bottom = min(arr.shape[0], int(ys.max()) + pad + 1)
    out = out.crop((left, top, right, bottom))

out.save(path, optimize=True)
sample = np.array(out)
print("saved", out.size)
print(
    "corner alpha",
    int(sample[0, 0, 3]),
    int(sample[0, -1, 3]),
    int(sample[-1, 0, 3]),
    int(sample[-1, -1, 3]),
)
