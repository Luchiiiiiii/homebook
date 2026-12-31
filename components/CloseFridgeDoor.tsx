"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function CloseFridgeDoor() {
  const [isClosing, setIsClosing] = useState(false);
  const router = useRouter();

  const handleClose = () => {
    if (isClosing) return; // prevent double-taps
    setIsClosing(true);

    setTimeout(() => {
      router.push("/?closing=1");
    }, 550);
  };

  return (
    <button
      type="button"
      onClick={handleClose}
      aria-label="Close fridge"
      className="mx-auto mt-6 flex w-fit cursor-pointer justify-center transition-transform duration-300"
    >
      <Image
        src={isClosing ? "/closed-fridge.png" : "/opened-fridge.png"}
        alt={isClosing ? "Closed pink retro fridge" : "Open pink retro fridge"}
        width={380}
        height={480}
        priority
        className={`h-auto w-64 transition-all duration-300 ${
          isClosing ? "scale-95" : "animate-pantry-breathe"
        }`}
      />
    </button>
  );
}