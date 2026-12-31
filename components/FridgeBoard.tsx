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
      {/* Filter bar */}
      <div
        role="tablist"
        aria-label="Filter fridge items by state"
        className="flex items-center justify-center gap-1 rounded-full border-2 border-pink-300 bg-pink-100/85 p-1.5 backdrop-blur-xs"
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
              className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition ${
                active
                  ? "bg-pink-950 text-[#fff7ee] shadow-xs"
                  : "text-pink-950/80 hover:bg-pink-200/70"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Shelves stay mounted; non-matching items dim */}
      {SHELF_META.map((shelf) => {
        const shelfItems = INITIAL_FRIDGE_ITEMS.filter(
          (item) => item.shelf === shelf.id
        );

        return (
          <section
            key={shelf.id}
            className="rounded-3xl border-2 border-pink-300/90 bg-pink-100/75 p-3.5 shadow-sm backdrop-blur-md"
          >
            <div className="mb-3 flex items-baseline justify-between border-b border-pink-300/80 pb-2">
              <div>
                <h2 className="text-sm font-bold text-pink-950">
                  {shelf.title}
                </h2>
                <p className="text-[11px] text-pink-900/70">{shelf.subtitle}</p>
              </div>
              <span className="rounded-full bg-[#fff7ee] px-2.5 py-0.5 text-[11px] font-semibold text-pink-950">
                {shelfItems.filter((i) => isMatch(i.state)).length}/
                {shelfItems.length}
              </span>
            </div>

            {shelfItems.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-pink-300 bg-[#fff7ee]/60 py-6 text-center text-xs text-pink-900/70">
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