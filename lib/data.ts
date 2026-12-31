export type PetId = "kopi" | "sambal" | "susu" | "pandan" | "teh";

export type Pet = {
  id: PetId;
  name: string;
  species: "Dog" | "Cat" | "Rabbit" | "Parrot";
  age: string;
  bg: string; // pastel card color
  story: string;
  need: string;
  raised: number;
  goal: number;
  rescuer: string;
  place: string;
};

export const PETS: Pet[] = [
  {
    id: "kopi",
    name: "Kopi",
    species: "Dog",
    age: "3 years",
    bg: "#FFD56B",
    story: "Kopi was found limping behind a coffee shop. His leg is healing, but he still needs two more vet visits before he can go up for adoption.",
    need: "Leg treatment",
    raised: 340,
    goal: 600,
    rescuer: "Aina",
    place: "Selangor",
  },
  {
    id: "sambal",
    name: "Sambal",
    species: "Cat",
    age: "2 years",
    bg: "#A9DDF3",
    story: "Sambal turned up at a night market and adopted a stall owner. She needs to be spayed and vaccinated before she finds a home.",
    need: "Spay and vaccines",
    raised: 120,
    goal: 300,
    rescuer: "Night Market Cats",
    place: "Penang",
  },
  {
    id: "susu",
    name: "Susu",
    species: "Rabbit",
    age: "1 year",
    bg: "#F8B9C6",
    story: "Kopi was found limping behind a coffee shop. His leg is healing, but he still needs two more vet visits before he can go up for adoption.",
    need: "Spay and vet check",
    raised: 90,
    goal: 250,
    rescuer: "Jalan Paws",
    place: "Johor",
  },
  {
    id: "pandan",
    name: "Pandan",
    species: "Parrot",
    age: "4 years",
    bg: "#CFC4F2",
    story: "Kopi was found limping behind a coffee shop. His leg is healing, but he still needs two more vet visits before he can go up for adoption.",
    need: "Bigger cage and checkup",
    raised: 410,
    goal: 700,
    rescuer: "Jalan Paws",
    place: "Johor",
  },
  {
    id: "teh",
    name: "Teh",
    species: "Dog",
    age: "7 years",
    bg: "#B4E3C2",
    story: "Kopi was found limping behind a coffee shop. His leg is healing, but he still needs two more vet visits before he can go up for adoption.",
    need: "Joint care",
    raised: 600,
    goal: 200,
    rescuer: "Aina",
    place: "Selangor",
  }

];

export const getPet = (id: string) => PETS.find((p) => p.id === id);