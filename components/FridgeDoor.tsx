"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function FridgeDoor() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleOpen = () => {
    if (isOpen) return; // prevent double-taps
    setIsOpen(true);

    // Wait 550ms so the user sees the open fridge, then navigate
    setTimeout(() => {
      router.push("/fridge");
    }, 300);
  };

  return (
    <button
      type="button"
      onClick={handleOpen}
      aria-label="Open fridge"
      className="mx-auto mt-6 flex w-fit justify-center cursor-pointer transition-transform duration-300"
    >
      <Image
        src={isOpen ? "/opened-fridge.png" : "/closed-fridge.png"}
        alt={isOpen ? "Open pink retro fridge" : "Closed pink retro fridge"}
        width={380}
        height={480}
        priority
        className={`h-auto w-64 transition-all duration-300 ${
          isOpen ? "scale-105" : "animate-pantry-breathe"
        }`}
      />
    </button>
  );
}