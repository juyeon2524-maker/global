"use client";

import { useState } from "react";

export type FaqItem = {
  category: string;
  q: string;
  a: string;
};

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div
            key={`${item.category}-${item.q}`}
            className="overflow-hidden rounded-xl border border-black/5 bg-white"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span>
                <span className="mr-2 rounded-full bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand-navy-800">
                  {item.category}
                </span>
                <span className="font-semibold text-brand-navy-900">
                  {item.q}
                </span>
              </span>
              <span
                className={`shrink-0 text-brand-navy-900 transition-transform ${
                  open ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            {open && (
              <div className="border-t border-black/5 px-5 py-4 text-sm leading-6 text-slate-600">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
