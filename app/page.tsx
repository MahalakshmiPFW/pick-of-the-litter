import { PETS } from "@/lib/data";
import { PetCard } from "@/components/PetCard";

export default function Home() {
  return (
    <main>
      <section className="bg-green text-white">
        <div className="mx-auto max-w-5xl px-5 pt-10 md:px-8 md:py-16">
          <h1 className="mt-6 text-4xl leading-tight md:text-6xl">
          Five pets. Pick one to help this month.
          </h1>
          <p className="mt-4 max-w-sm text-soft">
          You cover a bit of their food and vet care. Their rescuer sends you a photo every month.
          </p>
          <div className="-mx-5 mt-8 flex items-end gap-3 overflow-x-auto px-5 md:mx-0 md:px-0">
            {PETS.map((pet) => (
              <PetCard key={pet.id} pet={pet} selected={pet.id === "kopi"} />
            ))}
          </div>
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