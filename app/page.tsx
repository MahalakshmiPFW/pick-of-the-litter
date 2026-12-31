export default function Home() {
  return (
    <main>
      <section className="bg-green text-white">
        <div className="mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-16">
          <h1 className="mt-6 text-4xl leading-tight md:text-6xl">
          Five pets. Pick one to help this month.
          </h1>
          <p className="mt-4 max-w-sm text-soft">
          You cover a bit of their food and vet care. Their rescuer sends you a photo every month.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-5xl p-5 md:p-8">
        <button className="min-h-14 w-full rounded-xl bg-green font-bold text-white md:w-auto md:px-8">
          Sponsor Kopi for RM 20
        </button>
      </section>
    </main>
  );
}