"use client";

import Image from "next/image";
import {
  Soup,
  Wheat,
  Fish,
  Sprout,
  Milk,
  CupSoda,
  Cookie,
  Flame,
  Package,
} from "lucide-react";
import type { FoodCategory, FridgeItem } from "@/lib/fridge-items";

const CATEGORY_ICONS: Record<FoodCategory, typeof Soup> = {
  "soups-stews": Soup,
  "grains-starches": Wheat,
  proteins: Fish,
  produce: Sprout,
  "dairy-cold": Milk,
  drinks: CupSoda,
  "desserts-snacks": Cookie,
  "condiments-bases": Flame,
  "prep-supplies": Package,
};

const STATE_STYLES: Record<FridgeItem["state"], string> = {
  raw: "bg-sky-100 text-sky-900 border-sky-200",
  cooked: "bg-amber-100 text-amber-950 border-amber-200",
  sealed: "bg-pink-100 text-pink-900 border-pink-200",
  prep: "bg-rose-100 text-rose-900 border-rose-200",
};

interface FridgeItemCardProps {
  item: FridgeItem;
  dimmed: boolean;
}

export default function FridgeItemCard({ item, dimmed }: FridgeItemCardProps) {
  const Icon = CATEGORY_ICONS[item.category];

  return (
    <article
      className={`rounded-2xl border-2 border-pink-950/15 bg-[#fff7ee]/95 p-3 shadow-[2px_2px_0px_rgba(131,24,67,0.18)] transition duration-200 ${
        dimmed ? "pointer-events-none opacity-35 grayscale" : "opacity-100"
      }`}
    >
      <div className="flex items-start gap-2.5">
        {item.photoUrl ? (
          <Image
            src={item.photoUrl}
            alt={item.name}
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 rounded-xl border border-pink-300 object-cover"
          />
        ) : (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-pink-300 bg-pink-100/90 text-pink-950">
            <Icon className="h-5 w-5" strokeWidth={2.1} />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-pink-950">
            {item.name}
          </p>
          <p className="text-xs text-pink-900/75">
            {item.quantity}
            {item.expiresIn ? ` · ${item.expiresIn}` : ""}
          </p>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-1">
        <span
          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
            STATE_STYLES[item.state]
          }`}
        >
          {item.state}
        </span>
      </div>
    </article>
  );
}