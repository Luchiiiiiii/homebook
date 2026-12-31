"use client";

import { useState } from "react";
import FridgeItemCard from "@/components/FridgeItemCard";
import {
  INITIAL_FRIDGE_ITEMS,
  SHELF_META,
  type FoodState,
} from "@/lib/fridge-items";

type FilterOption = "ALL" | FoodState;

const FILTERS: { value: FilterOption; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "raw", label: "Raw" },
  { value: "cooked", label: "Cooked" },
  { value: "sealed", label: "Sealed" },
  { value: "prep", label: "Prep" },
];

export default function FridgeBoard() {
  const [filter, setFilter] = useState<FilterOption>("ALL");

  const isMatch = (state: FoodState) =>
    filter === "ALL" ? true : state === filter;

  return (
    <div className="mx-auto mt-5 w-full max-w-md space-y-4">
      {/* Translucent pink glass filter bar */}
      <div
        role="tablist"
        aria-label="Filter fridge items by state"
        className="flex items-center justify-center gap-1 rounded-full border border-white/45 bg-[#db869e]/35 p-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_6px_18px_rgba(95,35,55,0.12)] backdrop-blur-md"
      >
        {FILTERS.map((opt) => {
          const active = filter === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(opt.value)}
              className={`flex-1 rounded-full py-1.5 text-xs font-medium tracking-wide transition ${
                active
                  ? "bg-white/75 text-[#8a3c56] shadow-xs"
                  : "text-white drop-shadow-[0_1px_1px_rgba(95,35,55,0.3)] hover:bg-white/20"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Stacked translucent pink glass shelves */}
      {SHELF_META.map((shelf) => {
        const shelfItems = INITIAL_FRIDGE_ITEMS.filter(
          (item) => item.shelf === shelf.id
        );

        return (
          <section
            key={shelf.id}
            className="rounded-[28px] border border-white/40 bg-[#db869e]/38 p-3.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_8px_24px_rgba(95,35,55,0.12)] backdrop-blur-md"
          >
            <div className="mb-3 flex items-baseline justify-between border-b border-white/30 pb-2.5">
              <div>
                <h2 className="text-sm font-semibold tracking-wide text-white drop-shadow-[0_1px_1px_rgba(95,35,55,0.3)]">
                  {shelf.title}
                </h2>
                <p className="text-[11px] text-white/90">{shelf.subtitle}</p>
              </div>
              <span className="rounded-full border border-white/40 bg-white/20 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                {shelfItems.filter((i) => isMatch(i.state)).length}/
                {shelfItems.length}
              </span>
            </div>

            {shelfItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/45 bg-white/15 py-6 text-center text-xs text-white/90">
                Empty shelf — add your first item
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                {shelfItems.map((item) => (
                  <FridgeItemCard
                    key={item.id}
                    item={item}
                    dimmed={!isMatch(item.state)}
                  />
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}