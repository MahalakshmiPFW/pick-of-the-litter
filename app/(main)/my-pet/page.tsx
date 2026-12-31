"use client";

import Link from "next/link";
import { getPet } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function MyPetPage() {
  const { ready, sponsorship, stop } = useStore();

  // Until localStorage is read, show a placeholder (the same on the server and the first browser render)
  if (!ready) {
    return (
      <main className="mx-auto max-w-md px-5 py-8">
        <div className="h-[250px] animate-pulse rounded-3xl bg-mint" />
      </main>
    );
  }

  const pet = sponsorship && getPet(sponsorship.petId);

  if (!sponsorship || !pet) {
    return (
      <main className="mx-auto max-w-md px-5 py-8">
        <h1 className="text-[34px] leading-tight">No pet yet</h1>
        <p className="mt-3 text-lg text-mute">Pick one of this month&apos;s five and they&apos;ll show up here.</p>
        <Link href="/" className="mt-6 flex min-h-14 items-center justify-center rounded-xl bg-green font-bold text-white">
          Meet this month&apos;s five
        </Link>
      </main>
    );
  }

  const since = new Date(sponsorship.since).toLocaleDateString("en-MY", { month: "long", year: "numeric" });

  return (
    <main className="mx-auto max-w-md px-5 py-8">
      <div className="flex h-[250px] items-end overflow-hidden rounded-3xl" style={{ background: pet.bg }}>
        <img src={`/pets/${pet.id}.svg`} alt={pet.name} className="h-[230px] w-full object-contain object-bottom" />
      </div>
      <h1 className="mt-6 text-[34px] leading-tight">You&apos;re sponsoring {pet.name}</h1>
      <dl className="mt-5 divide-y divide-line border-y border-line">
        <div className="grid grid-cols-[110px_1fr] gap-3 py-4">
          <dt className="font-bold">Monthly</dt>
          <dd className="text-mute">RM {sponsorship.amount}</dd>
        </div>
        <div className="grid grid-cols-[110px_1fr] gap-3 py-4">
          <dt className="font-bold">Since</dt>
          <dd className="text-mute">{since}</dd>
        </div>
        <div className="grid grid-cols-[110px_1fr] gap-3 py-4">
          <dt className="font-bold">Goes to</dt>
          <dd className="text-mute">{pet.need}</dd>
        </div>
      </dl>
      <p className="mt-5 rounded-2xl bg-mint p-5">Your first photo update from {pet.name}&apos;s rescuer arrives next month.</p>
      <button type="button" onClick={stop} className="mt-6 min-h-12 w-full rounded-xl border-2 border-line font-semibold text-danger">
        Stop sponsoring
      </button>
    </main>
  );
}