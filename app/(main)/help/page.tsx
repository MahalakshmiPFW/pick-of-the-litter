import { Accordion } from "@/components/Accordion";

const FAQS = [
  {
    q: "How does Pick of the Litter work?",
    a: "Every month you meet five shelter pets. Pick one to sponsor for RM 10, 20 or 50, or skip the month. Their rescuer sends you a photo update.",
  },
  {
    q: "Where does my money go?",
    a: "Straight to the pet you picked: food, vet visits or whatever their card says they need.",
  },
  {
    q: "Can I skip a month or switch pets?",
    a: "Yes. We email you before each payment, so you can stay, switch to a new pet or skip.",
  },
  {
    q: "Is this a real charity?",
    a: "Not yet. Pick of the Litter is a hackathon demo, so payments run in test mode and no money moves.",
  },
  {
    q: "I run a shelter. How do I join?",
    a: "Head to For rescuers to add your pets and upload monthly photos.",
  },
];

export default function HelpPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-8">
      <h1 className="text-[34px] leading-tight">Help</h1>
      <p className="mt-2 mb-6 text-lg text-mute">Quick answers to common questions.</p>
      <Accordion items={FAQS} />
    </main>
  );
}