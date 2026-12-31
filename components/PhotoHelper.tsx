"use client";

import { useEffect, useRef, useState } from "react";
import { getPhotoStats } from "@/lib/photoStats";

type Result = { score: number; tips: string[]; model: string };

// One status at a time: no "loading and error at once" bugs
type Status =
  | { kind: "idle" }
  | { kind: "checking" }
  | { kind: "done"; result: Result }
  | { kind: "error"; message: string };

export function PhotoHelper() {
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [dragging, setDragging] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  // Free the preview's memory when it changes or the component goes away
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  async function check(file: File) {
    if (!file.type.startsWith("image/")) {
      setStatus({ kind: "error", message: "That isn't a photo. Pick a JPG, PNG or WebP." });
      return;
    }

    abortRef.current?.abort(); // cancel an older check that's still running
    const controller = new AbortController();
    abortRef.current = controller;

    setPreview(URL.createObjectURL(file));
    setStatus({ kind: "checking" });

    try {
      const stats = await getPhotoStats(file);
      const body = new FormData();
      body.append("photo", file);
      body.append("stats", JSON.stringify(stats));

      const res = await fetch("/api/photo-check", { method: "POST", body, signal: controller.signal });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setStatus({ kind: "done", result: data });
    } catch (err) {
      if (controller.signal.aborted) return; // a newer photo replaced this one
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <label
        onDragOver={(e) => {
          e.preventDefault(); // allow dropping
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault(); // stop the browser opening the file
          setDragging(false);
          const file = e.dataTransfer.files[0];
          if (file) check(file);
        }}
        className={`relative flex min-h-[280px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed p-6 text-center has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-sun ${
          dragging ? "border-green bg-mint" : "border-dim"
        }`}
      >
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) check(file);
            e.target.value = ""; // so picking the same file again still fires onChange
          }}
        />
        {preview ? (
          <img src={preview} alt="The photo you picked" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <>
            <span className="text-lg font-bold">Drop a photo here</span>
            <span className="mt-1 text-mute">or tap to choose one</span>
          </>
        )}
      </label>

      <div aria-live="polite">
        {status.kind === "idle" && (
          <p className="text-lg text-mute">Pick a photo of a pet and we&apos;ll tell you how to make it stand out.</p>
        )}

        {status.kind === "checking" && (
          <div>
            <p className="font-bold">Checking your photo…</p>
            <div className="mt-3 h-3 animate-pulse rounded-full bg-mint" />
          </div>
        )}

        {status.kind === "error" && (
          <p role="alert" className="rounded-2xl border-2 border-danger p-4 font-semibold text-danger">
            {status.message}
          </p>
        )}

        {status.kind === "done" && (
          <div>
            <p className="text-sm font-semibold text-mute">Photo score</p>
            <p className="font-display text-5xl font-extrabold">
              {status.result.score}
              <span className="text-2xl text-mute">/100</span>
            </p>
            <meter min={0} max={100} low={50} high={75} optimum={100} value={status.result.score} className="mt-3 h-3 w-full">
              {status.result.score} out of 100
            </meter>
            <h2 className="mt-5 text-xl">Tips</h2>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-lg">
              {status.result.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-mute">Scored by simple rules ({status.result.model}). The trained model comes next.</p>
          </div>
        )}
      </div>
    </div>
  );
}