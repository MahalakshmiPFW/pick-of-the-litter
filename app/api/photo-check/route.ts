// POST /api/photo-check: runs on the server, never in the browser
const MAX_BYTES = 8 * 1024 * 1024; // 8 MB
const TYPES = ["image/jpeg", "image/png", "image/webp"];

type Stats = { width: number; height: number; brightness: number; contrast: number; sharpness: number };

export async function POST(request: Request) {
  const form = await request.formData();
  const photo = form.get("photo");

  // Check everything again here: anyone can call this URL, not just our page
  if (!(photo instanceof File)) {
    return Response.json({ error: "No photo was sent." }, { status: 400 });
  }
  if (!TYPES.includes(photo.type)) {
    return Response.json({ error: "Use a JPG, PNG or WebP photo." }, { status: 415 });
  }
  if (photo.size > MAX_BYTES) {
    return Response.json({ error: "That photo is over 8 MB. Try a smaller one." }, { status: 413 });
  }

  let stats: Stats;
  try {
    stats = JSON.parse(String(form.get("stats")));
    if (!Object.values(stats).every((n) => typeof n === "number" && Number.isFinite(n))) throw new Error();
  } catch {
    return Response.json({ error: "Couldn't read the photo details." }, { status: 400 });
  }

  // v0: simple rules. Later this is where the Pawpularity model's score goes.
  const tips: string[] = [];
  let score = 100;

  if (stats.brightness < 70) {
    score -= 25;
    tips.push("It's quite dark. Try near a window or in daylight.");
  } else if (stats.brightness > 200) {
    score -= 15;
    tips.push("It's very bright. Move out of direct sun or turn off the flash.");
  }
  if (stats.contrast < 35) {
    score -= 15;
    tips.push("It looks flat. A plain background that contrasts with the pet's fur helps.");
  }
  if (stats.sharpness < 8) {
    score -= 25;
    tips.push("It looks blurry. Hold still, tap the pet's face to focus, and use more light.");
  }
  if (Math.min(stats.width, stats.height) < 600) {
    score -= 15;
    tips.push("It's small. Use the original photo, not a screenshot.");
  }
  if (tips.length === 0) tips.push("Looks great. Eyes looking at the camera make it even better.");

  return Response.json({ score: Math.max(5, score), tips, model: "rules-v0" });
}