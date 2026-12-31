import Link from "next/link";
import { Suspense } from "react";
import { getPet } from "@/lib/data";

type Props = { searchParams: Promise<{ pet?: string; amount?: string }> };

export default function SponsoredPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-md px-5 py-8 text-mute">Loading…</main>}>
      <Sponsored searchParams={searchParams} />
    </Suspense>
  );
}

async function Sponsored({ searchParams }: Props) {
  const { pet: petId, amount } = await searchParams;
  const pet = getPet(petId ?? "");

  if (!pet) {
    return (
      <main className="mx-auto max-w-md px-5 py-8">
        <h1 className="text-3xl">No sponsorship yet</h1>
        <Link href="/" className="mt-3 inline-block font-semibold text-green underline">Pick a pet</Link>
      </main>
    );
  }

  const rows = [
    ["Today", "A receipt is in your inbox."],
    ["January", `Your first photo and a line from ${pet.name}'s rescuer.`],
    ["Every month", `Stay with ${pet.name}, switch to someone new, or skip.`],
  ];

  return (
    <main className="mx-auto max-w-md px-5 py-8">
      <div className="flex h-[250px] items-end overflow-hidden rounded-3xl" style={{ background: pet.bg }}>
        <img src={`/pets/${pet.id}.svg`} alt={pet.name} className="anim anim-pop h-[230px] w-full object-contain object-bottom" />
      </div>
      <h1 className="mt-7 text-[38px] leading-tight">{pet.name} has you now</h1>
      <p className="mt-3 text-lg text-mute">Thank you. Your RM {amount} goes toward: {pet.need.toLowerCase()}.</p>
      <dl className="mt-6 divide-y divide-line border-y border-line">
        {rows.map(([title, text]) => (
          <div key={title} className="grid grid-cols-[110px_1fr] gap-3 py-4">
            <dt className="font-bold">{title}</dt>
            <dd className="text-mute">{text}</dd>
          </div>
        ))}
      </dl>
      <Link href="/my-pet" className="mt-7 flex min-h-14 items-center justify-center rounded-xl bg-green font-bold text-white">
        See my sponsorship
      </Link>
    </main>
  );
}