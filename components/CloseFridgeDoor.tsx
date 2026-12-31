"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

export default function CloseFridgeDoor() {
  const [isClosing, setIsClosing] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setIsClosing(false);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [pathname]);

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);

    timerRef.current = setTimeout(() => {
      router.push("/");
    }, 550);
  };

  return (
    <button
      type="button"
      onClick={handleClose}
      aria-label="Close fridge"
      className="mx-auto flex w-fit cursor-pointer justify-center transition-transform duration-300"
    >
      <Image
        src={isClosing ? "/closed-fridge.png" : "/opened-fridge.png"}
        alt={isClosing ? "Closed pink retro fridge" : "Open pink retro fridge"}
        width={380}
        height={480}
        priority
        className={`h-auto w-14 transition-all duration-300 ${
          isClosing ? "scale-95" : "animate-pantry-breathe"
        }`}
      />
    </button>
  );
}