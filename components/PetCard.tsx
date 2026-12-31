import type { Pet } from "@/lib/data";

type Props = {
  pet: Pet;
  selected: boolean;
  onSelect: () => void;
};

export function PetCard({ pet, selected, onSelect }: Props) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`flex w-[150px] shrink-0 flex-col overflow-hidden rounded-t-[20px] pt-4 text-left text-ink transition-[height] duration-300 md:w-auto md:flex-1 ${
        selected ? "h-[300px] md:h-[270px]" : "h-[250px] md:h-[225px]"
      }`}
      style={{ background: pet.bg }}
    >
      <span className="px-4 font-display text-[26px] font-extrabold leading-tight">{pet.name}</span>
      <span className="px-4 pt-1 text-sm font-medium">
        {pet.species}, {pet.age}
      </span>
      {selected && (
        <span className="mx-4 mt-2.5 self-start rounded-full bg-ink px-2.5 py-1 text-xs font-bold text-white">
          Your pick
        </span>
      )}
      <img
        src={`/pets/${pet.id}.svg`}
        alt=""
        className="mt-auto h-[150px] w-full object-contain object-bottom md:h-[140px]"
      />
    </button>
  );
}