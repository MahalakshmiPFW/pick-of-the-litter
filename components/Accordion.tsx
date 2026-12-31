"use client";

import { useId, useState } from "react";

type Item = { q: string; a: string };

export function Accordion({ items }: { items: Item[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const id = useId(); // unique, and the same on server and client

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const buttonId = `${id}-button-${i}`;
        const panelId = `${id}-panel-${i}`;

        return (
          <div key={item.q}>
            <h2>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left font-display text-lg font-bold"
              >
                {item.q}
                <span aria-hidden="true" className={`text-2xl leading-none transition-transform ${isOpen ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
            </h2>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen} className="pb-5 text-lg text-mute">
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}