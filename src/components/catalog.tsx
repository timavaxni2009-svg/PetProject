"use client";

import { useState } from "react";
import { PRICE_DATA } from "../shared/data/catalog.data";

export default function Catalog() {
  const [openId, setOpenId] = useState<string | null>("general");

  return (
    <section id="catalog" className="items-center max-w-[1420px] m-auto px-8 lg:px-20 py-24">
      <h2 className="text-5xl font-medium mb-8">Прайс</h2>

      <div className="rounded-[20px] overflow-hidden border border-[#7FB9E6]">
        {PRICE_DATA.map((cat) => {
          const isOpen = openId === cat.id;
          return (
            <div key={cat.id} className="border-b border-[#7FB9E6] last:border-b-0">
              <button
                onClick={() => setOpenId(isOpen ? null : cat.id)}
                className="w-full flex justify-between items-center px-6 py-5 bg-[#9DD2FF] text-xl text-left"
              >
                {cat.title}
                <span className="text-2xl leading-none">{isOpen ? "−" : "+"}</span>
              </button>

              {isOpen && (
                <div>
                  {cat.items.map((item, i) => (
                    <div
                      key={i}
                      className="flex justify-between gap-4 px-6 py-4 border-b border-gray-200 last:border-b-0 text-sm"
                    >
                      <p>{item.service}</p>
                      <span className="italic whitespace-nowrap">{item.price}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}