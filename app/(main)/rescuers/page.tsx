import { PhotoHelper } from "@/components/PhotoHelper";

export default function RescuersPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-8 md:px-8">
      <h1 className="text-[34px] leading-tight">For rescuers</h1>
      <p className="mt-2 mb-6 max-w-2xl text-lg text-mute">
        Better photos get pets noticed. Check a photo before you post it.
      </p>
      <PhotoHelper />
    </main>
  );
}