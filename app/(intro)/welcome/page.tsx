import Link from "next/link";
import { PawLogo, PawTrail } from "@/components/paws";
import { MarkSeen } from "@/components/MarkSeen";

export default function WelcomePage() {
  return (
    <div className="min-h-dvh bg-green">
      <main className="relative mx-auto flex min-h-dvh max-w-[430px] flex-col overflow-hidden px-7 pb-7 text-white">
        <MarkSeen />
        <PawTrail />

        <div className="flex flex-col items-center gap-[22px] pt-[244px] text-center">
          <PawLogo animate delay={1.1} />
          <h1 className="flex flex-col items-center gap-1 leading-[0.95]">
            <span className="anim anim-rise text-[32px]" style={{ animationDelay: "1.75s" }}>Pick of the</span>
            <span className="anim anim-rise text-[68px] tracking-tight text-sun" style={{ animationDelay: "1.9s" }}>Litter</span>
          </h1>
          <p className="anim anim-fade text-[19px] text-soft" style={{ animationDelay: "2.25s" }}>
            Five pets. One pick. Every month.
          </p>
        </div>

        <div className="anim anim-rise mt-auto flex flex-col gap-1.5 pt-10" style={{ animationDelay: "2.6s" }}>
          <Link href="/onboarding" className="flex min-h-14 items-center justify-center rounded-xl bg-sun text-[17px] font-bold text-green">
            Get started
          </Link>
          <Link href="/my-pet" className="flex min-h-12 items-center justify-center font-semibold underline underline-offset-4">
            I already sponsor a pet
          </Link>
        </div>
      </main>
    </div>
  );
}