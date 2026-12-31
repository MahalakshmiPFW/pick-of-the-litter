"use client";

import { useRef, useState } from "react";
import { useStore } from "@/lib/store";

export function SignIn() {
  const { ready, email, signIn, signOut } = useStore();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  function open() {
    setError("");
    dialogRef.current?.showModal(); // modal: traps focus, Esc closes, page behind is inert
    inputRef.current?.focus(); // start in the email box
  }

  function close() {
    dialogRef.current?.close(); // the browser puts focus back on the button that opened it
  }

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(value.trim())) {
      setError("Enter an email address like you@example.com");
      return;
    }
    close();
    signIn(value.trim());
  }

  const button = "flex min-h-11 items-center whitespace-nowrap rounded-full border-2 border-white/40 px-4 text-[15px] font-semibold text-white hover:border-white";

  // Keep the space while localStorage loads, so the bar doesn't jump
  if (!ready) return <span aria-hidden="true" className="min-h-11 w-[84px]" />;

  if (email) {
    return (
      <button type="button" onClick={signOut} className={button}>
        Sign out
      </button>
    );
  }

  return (
    <>
      <button type="button" onClick={open} className={button}>
        Sign in
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="signin-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) close(); // a click on the dark backdrop
        }}
        className="m-auto w-[min(92vw,420px)] rounded-3xl p-0 text-ink backdrop:bg-ink/60"
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 id="signin-title" className="text-[28px] leading-tight">Sign in</h2>
            <button type="button" onClick={close} aria-label="Close" className="-mt-1 -mr-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl hover:bg-mint">
              ×
            </button>
          </div>
          <p className="mt-2 text-mute">We&apos;ll email you a sign-in link. No password needed.</p>

          <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-4">
            <div>
              <label htmlFor="signin-email" className="block font-bold">Email</label>
              <input
                ref={inputRef}
                id="signin-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  setError("");
                }}
                aria-invalid={!!error}
                aria-describedby={error ? "signin-error" : undefined}
                className={`mt-2 block min-h-14 w-full rounded-xl border-2 px-4 text-lg ${error ? "border-danger" : "border-dim"}`}
              />
              {error && <p id="signin-error" role="alert" className="mt-2 font-semibold text-danger">{error}</p>}
            </div>
            <button type="submit" className="min-h-14 rounded-xl bg-green font-bold text-white">Send me a link</button>
            <p className="text-center text-sm text-mute">Demo: no email is sent. You&apos;re signed in on this device.</p>
          </form>
        </div>
      </dialog>
    </>
  );
}