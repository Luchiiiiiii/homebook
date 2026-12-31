"use client";

import { usePathname, useSearchParams } from "next/navigation";
import FridgeDoor from "@/components/FridgeDoor";

export default function FridgeHomeSlot() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const remountKey = `${pathname}?${searchParams.toString()}`;

  return <FridgeDoor key={remountKey} />;
}