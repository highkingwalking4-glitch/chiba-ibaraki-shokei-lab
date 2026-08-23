"use client";

import { useState } from "react";
import type { FaqItem } from "@/data/faq";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line rounded-xl border border-line bg-surface">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-[14.5px] font-bold text-ink">
                <span className="text-accent mr-2">Q.</span>
                {item.question}
              </span>
              <span
                className={`shrink-0 text-lg text-muted transition-transform ${isOpen ? "rotate-45" : ""}`}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 text-[13.5px] leading-relaxed text-ink/85">
                <span className="text-primary font-bold mr-2">A.</span>
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
