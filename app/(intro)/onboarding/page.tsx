"use client";

import Link from "next/link";
import { useState } from "react";
import { PawLogo } from "@/components/paws";
import { getPet, type Pet } from "@/lib/data";

const kopi = getPet("kopi")!;
const sambal = getPet("sambal")!;
const susu = getPet("susu")!;

function Card({ pet, w, h, ring = false }: { pet: Pet; w: number; h: number; ring?: boolean }) {
  return (
    <div
      className={`flex items-end overflow-hidden rounded-[20px] ${ring ? "ring-4 ring-white" : ""}`}
      style={{ width: w, height: h, background: pet.bg }}
    >
      <img src={`/pets/${pet.id}.svg`} alt="" className="h-[calc(100%-16px)] w-full object-contain object-bottom" />
    </div>
  );
}

const STEPS = [
  {
    title: "Meet five pets every month",
    body: "On the 1st, local rescuers share five pets who need help with food and vet bills.",
    art: (
      <div className="relative h-[250px] w-[300px]">
        <div className="anim anim-deal absolute left-2 top-11 -rotate-10"><Card pet={sambal} w={128} h={168} /></div>
        <div className="anim anim-deal absolute right-2 top-11 rotate-10" style={{ animationDelay: "0.1s" }}><Card pet={susu} w={128} h={168} /></div>
        <div className="anim anim-deal absolute left-[76px] top-3.5" style={{ animationDelay: "0.2s" }}><Card pet={kopi} w={148} h={196} ring /></div>
      </div>
    ),
  },
  {
    title: "Pick one to sponsor",
    body: "Give RM 10, 20 or 50 a month. Skip a month, switch pets or stop any time.",
    art: (
      <div className="relative flex h-[250px] w-[240px] justify-center">
        <div className="anim anim-rise"><Card pet={kopi} w={190} h={210} /></div>
        <p className="anim anim-rise absolute bottom-0 rounded-full bg-white px-5 py-2.5 text-[17px] font-bold text-green" style={{ animationDelay: "0.4s" }}>
          RM 20 a month
        </p>
      </div>
    ),
  },
  {
    title: "Hear how they're doing",
    body: "Their rescuer sends you a photo and a line every month, right up to adoption day.",
    art: (
      <div className="anim anim-rise w-[250px] overflow-hidden rounded-[20px] border border-line bg-white">
        <Card pet={kopi} w={250} h={150} />
        <div className="px-4 pb-4 pt-3.5">
          <p className="text-[15px]">&ldquo;He did a full lap of the yard today.&rdquo;</p>
          <p className="mt-1 text-[13px] text-mute">From Aina, 20 January</p>
        </div>
      </div>
    ),
  },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const last = step === STEPS.length - 1;
  const s = STEPS[step];

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="bg-green">
        <div className="mx-auto flex min-h-14 max-w-[430px] items-center justify-between px-5">
          <span className="flex items-center gap-2 font-display text-[19px] font-extrabold text-sun">
            <PawLogo size={26} />
            <span className="max-[359px]:sr-only">Pick of the Litter</span>
          </span>
          <Link href="/" className="flex min-h-11 items-center font-semibold text-white underline underline-offset-4">
            Skip
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[430px] flex-1 flex-col px-5 pb-6 pt-4">
        {/* key={step} remounts this block, so the entrance animation replays on every step */}
        <section key={step} className="flex flex-col gap-6" aria-live="polite">
          <div className="flex h-[330px] items-center justify-center overflow-hidden rounded-[28px] bg-mint">{s.art}</div>
          <div className="anim anim-slide flex flex-col gap-2.5">
            <h1 className="text-[32px] leading-tight">{s.title}</h1>
            <p className="text-lg leading-relaxed text-mute">{s.body}</p>
          </div>
        </section>

        <div className="mt-auto flex flex-col gap-2.5 pt-6">
          <div className="flex justify-center">
            {STEPS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setStep(i)}
                aria-label={`Step ${i + 1} of ${STEPS.length}`}
                aria-current={i === step ? "step" : undefined}
                className="-mx-2.5 flex h-11 w-11 items-center justify-center"
              >
                <span
                  className="block h-2.5 rounded-full transition-all duration-300"
                  style={{ width: i === step ? 28 : 10, background: i === step ? "#0B4A38" : "#B9C7C0" }}
                />
              </button>
            ))}
          </div>
          {last ? (
            <Link href="/" className="flex min-h-14 items-center justify-center rounded-xl bg-green font-bold text-white">
              Meet this month&apos;s five
            </Link>
          ) : (
            <button type="button" onClick={() => setStep(step + 1)} className="min-h-14 rounded-xl bg-green font-bold text-white">
              Next
            </button>
          )}
          <div className="flex min-h-12 justify-between">
            {step > 0 ? (
              <button type="button" onClick={() => setStep(step - 1)} className="font-semibold text-green underline">
                Back
              </button>
            ) : (
              <span />
            )}
            <Link href="/rescuers" className="flex items-center font-semibold text-green underline">
              I&apos;m a rescuer
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}