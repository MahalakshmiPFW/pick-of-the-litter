export default function Home() {
  return (
    <main>
      <section className="bg-green px-5 py-10 text-white md:px-8 md:py-16">
        <p className="font-display text-xl font-extrabold text-sun">Pick of the Litter</p>
        <h1 className="mt-6 text-4xl leading-tight md:text-6xl">
          Five pets. Pick one to help this month.
        </h1>
        <p className="mt-4 max-w-sm text-soft">
          You cover a bit of their food and vet care. Their rescuer sends you a photo every month.
        </p>
      </section>
      <section className="p-5 md:p-8">
        <button className="min-h-14 w-full rounded-xl bg-green font-bold text-white md:w-auto md:px-8">
          Sponsor Kopi for RM 20
        </button>
      </section>
    </main>
  );
}