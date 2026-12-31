// Runs in the browser: measures a photo using a small canvas copy of it
export type PhotoStats = {
  width: number;
  height: number;
  brightness: number; // 0 (black) to 255 (white)
  contrast: number; // spread of light and dark
  sharpness: number; // edge strength: low means blurry
};

export async function getPhotoStats(file: File): Promise<PhotoStats> {
  const bitmap = await createImageBitmap(file);
  const { width, height } = bitmap;

  // Shrink to at most 256px on the long side: fast, and plenty for these checks
  const scale = Math.min(1, 256 / Math.max(width, height));
  const w = Math.max(1, Math.round(width * scale));
  const h = Math.max(1, Math.round(height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  const { data } = ctx.getImageData(0, 0, w, h); // [r, g, b, a, r, g, b, a, ...]

  // Brightness of every pixel (how bright it looks to the eye)
  const lum = new Float32Array(w * h);
  let sum = 0;
  for (let i = 0; i < w * h; i++) {
    lum[i] = 0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2];
    sum += lum[i];
  }
  const brightness = sum / lum.length;

  let variance = 0;
  for (const v of lum) variance += (v - brightness) ** 2;
  const contrast = Math.sqrt(variance / lum.length);

  // Sharpness: how much each pixel differs from its 4 neighbours (blur smooths this out)
  let edges = 0;
  let count = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const lap = 4 * lum[i] - lum[i - 1] - lum[i + 1] - lum[i - w] - lum[i + w];
      edges += lap * lap;
      count++;
    }
  }
  const sharpness = count ? Math.sqrt(edges / count) : 0;

  return { width, height, brightness, contrast, sharpness };
}