"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function FridgeDoor() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const reset = () => setIsOpen(false);
    window.addEventListener("pageshow", reset);
    const onVisibility = () => {
      if (document.visibilityState === "visible") setIsOpen(false);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("pageshow", reset);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);

    setTimeout(() => {
      router.push("/fridge");
    }, 300);
  };

  return (
    <button
      type="button"
      onClick={handleOpen}
      aria-label="Open fridge"
      className="mx-auto mt-6 flex w-fit cursor-pointer justify-center transition-transform duration-300"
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