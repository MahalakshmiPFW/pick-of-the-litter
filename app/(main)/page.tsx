"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { PETS, getPet, type PetId } from "@/lib/data";
import { PetCard } from "@/components/PetCard";
import { ProgressBar } from "@/components/ProgressBar";

const AMOUNTS = [10, 20, 50];

export default function Home() {
  const [pickedId, setPickedId] = useState<PetId>("kopi");
  const [amount, setAmount] = useState(20);
  const [skipped, setSkipped] = useState(false);
  
  const router = useRouter();
  const { ready, seenIntro } = useStore();

  useEffect(() => {
    if (ready && !seenIntro) router.replace("/welcome");
  }, [ready, seenIntro, router]);

  const pet = getPet(pickedId)!; // derived from state, not stored separately

  return (
    <>
      <section className="bg-green text-white">
        <div className="mx-auto max-w-5xl px-5 pt-10 md:px-8 md:pt-16">
          <h1 className="text-balance text-4xl leading-tight md:text-6xl">Five pets. Pick one to help this month.</h1>
          <p className="mt-4 max-w-sm text-soft">
            You cover a bit of their food and vet care. Their rescuer sends you a photo every month.
          </p>
          <div
            role="radiogroup"
            aria-label="This month's five pets"
            className="-mx-5 mt-8 flex items-end gap-3 overflow-x-auto px-5 md:mx-0 md:px-0"
          >
            {PETS.map((p) => (
              <PetCard
                key={p.id}
                pet={p}
                selected={p.id === pickedId}
                onSelect={() => {
                  setPickedId(p.id);
                  setSkipped(false);
                }}
              />
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-5 py-8 md:px-8">
        <div className="grid gap-8 md:grid-cols-[1fr_300px] md:gap-14">
          <div aria-live="polite">
            <h2 className="text-3xl">Meet {pet.name}</h2>
            <p className="mt-3 max-w-xl leading-relaxed text-mute">{pet.story}</p>
            <div className="mt-6 max-w-md">
              <ProgressBar label={pet.need} value={pet.raised} max={pet.goal} />
            </div>
            <p className="mt-3 text-sm text-mute">Cared for by {pet.rescuer}, {pet.place}</p>
          </div>

          <div className="rounded-2xl border-2 border-ink p-5">
            {skipped ? (
              <div>
                <h3 className="text-xl">Skipped for this month</h3>
                <p className="mt-2 text-mute">You won&apos;t be charged. Five new pets arrive on the 1st.</p>
                <button onClick={() => setSkipped(false)} className="mt-3 font-semibold text-green underline">
                  Pick someone after all
                </button>
              </div>
            ) : (
              <>
                <fieldset>
                  <legend className="font-bold">Monthly amount</legend>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {AMOUNTS.map((a) => (
                      <label
                        key={a}
                        className={`flex min-h-12 cursor-pointer items-center justify-center rounded-xl border-2 font-bold has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-sun ${
                          a === amount ? "border-ink bg-sun" : "border-dim"
                        }`}
                      >
                        <input
                          type="radio"
                          name="amount"
                          checked={a === amount}
                          onChange={() => setAmount(a)}
                          className="sr-only"
                        />
                        RM {a}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <Link
                  href={`/checkout?pet=${pet.id}&amount=${amount}`}
                  className="mt-4 flex min-h-14 items-center justify-center rounded-xl bg-green font-bold text-white"
                >
                  Sponsor {pet.name} for RM {amount}
                </Link>
                <div className="mt-2 text-center">
                  <button onClick={() => setSkipped(true)} className="min-h-11 font-semibold text-green underline">
                    Skip this month
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </>
  );
}