"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { getPet } from "@/lib/data";
import { useStore } from "@/lib/store";


const AMOUNTS = [10, 20, 50];
const METHODS = [
  { id: "fpx", label: "Online banking", sub: "FPX" },
  { id: "card", label: "Card", sub: "Credit or debit" },
  { id: "ewallet", label: "E-wallet", sub: "Pay from your phone" },
];

function Checkout() {
  const params = useSearchParams();
  const router = useRouter();
  const { sponsor } = useStore();

  // Read and check values from the URL: never trust them blindly
  const pet = getPet(params.get("pet") ?? "");
  const raw = Number(params.get("amount"));
  const amount = AMOUNTS.includes(raw) ? raw : 20;

  const [email, setEmail] = useState("");
  const [method, setMethod] = useState("fpx");
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);

  if (!pet) {
    return (
      <main className="mx-auto max-w-md px-5 py-8">
        <h1 className="text-3xl">Pick a pet first</h1>
        <Link href="/" className="mt-3 inline-block font-semibold text-green underline">
          Meet this month&apos;s five
        </Link>
      </main>
    );
  }

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault(); // stop the browser's full-page form submit
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Enter an email address like you@example.com");
      return;
    }
    setPaying(true);
    sponsor(pet!.id, amount);
    
    // Pretend payment (no money moves). Stripe test mode can go here later.
    setTimeout(() => router.push(`/sponsored?pet=${pet!.id}&amount=${amount}`), 700);
  }

  return (
    <main className="mx-auto max-w-md px-5 py-8">
      <p className="inline-flex rounded-full bg-pick px-3 py-1 text-sm font-semibold">● Test mode: no real charges</p>
      <h1 className="mt-4 text-[34px] leading-tight">Sponsor {pet.name}</h1>

      <div className="mt-5 flex items-center gap-4">
        <div className="flex h-[84px] w-[84px] items-end overflow-hidden rounded-2xl" style={{ background: pet.bg }}>
          <img src={`/pets/${pet.id}.svg`} alt="" className="h-[76px] w-full object-contain object-bottom" />
        </div>
        <div>
          <p className="text-xl font-bold">RM {amount} a month</p>
          <p className="text-mute">Goes to: {pet.need}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-7 flex flex-col gap-6">
        <div>
          <label htmlFor="email" className="block text-lg font-bold">Where should we send photos?</label>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            aria-invalid={!!error}
            aria-describedby={error ? "email-error" : undefined}
            className={`mt-2.5 block min-h-14 w-full rounded-xl border-2 px-4 text-lg ${error ? "border-danger" : "border-dim"}`}
          />
          {error && (
            <p id="email-error" role="alert" className="mt-2 font-semibold text-danger">{error}</p>
          )}
        </div>

        <fieldset>
          <legend className="text-lg font-bold">How do you want to pay?</legend>
          <div className="mt-2.5 flex flex-col gap-2.5">
            {METHODS.map((m) => (
              <label
                key={m.id}
                className={`flex min-h-16 cursor-pointer items-center gap-4 rounded-xl border-2 px-4 ${
                  method === m.id ? "border-ink bg-[#FFF3CF]" : "border-line"
                }`}
              >
                <input
                  type="radio"
                  name="method"
                  checked={method === m.id}
                  onChange={() => setMethod(m.id)}
                  className="h-5 w-5 accent-ink"
                />
                <span>
                  <span className="block text-lg font-bold">{m.label}</span>
                  <span className="block text-mute">{m.sub}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <p className="rounded-2xl bg-mint p-5">
          <strong>RM {amount} today, then monthly.</strong> We email you before each payment, so you can switch pets or skip.
        </p>

        <button type="submit" disabled={paying} className="min-h-14 rounded-xl bg-green font-bold text-white disabled:opacity-60">
          {paying ? "Paying…" : `Pay RM ${amount}`}
        </button>
        <p className="text-center text-mute">This is a demo: no real payment is taken and no card details are collected.</p>
      </form>
    </main>
  );
}

// useSearchParams needs a Suspense boundary in the App Router
export default function CheckoutPage() {
  return (
    <Suspense>
      <Checkout />
    </Suspense>
  );
}