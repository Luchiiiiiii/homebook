import { Corinthia } from "next/font/google";
import Image from "next/image";
import { Bell, Menu } from "lucide-react";

const corinthia = Corinthia({
  weight: "700",
  
});

export default function HomePage() {
  return (
    <main className="min-h-screen bg-cover bg-center bg-fixed px-4 py-6" style={{ backgroundImage: "url('/cheetah-bg.jpeg')" }}>

      <header className="mx-auto flex w-full max-w-md items-center justify-between px-4 pt-4">
        {/* Left: Menu button */}
        <button
          type="button"
          aria-label="Menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-pink-300 bg-pink-100/90 text-pink-950 shadow-sm backdrop-blur-xs">
          <Menu className="h-5 w-5" strokeWidth={2.2} />
        </button>
        

        <h1
          className="font-corinthia text-6xl text-pink-950"
          style={{
            paintOrder: "stroke fill",
            WebkitTextStroke: "8px #fff7ee",
            filter: "drop-shadow(0 2px 4px rgba(131, 24, 67, 0.2))",
          }}>
          Homebook
        </h1>

          {/* Right: Notification Bell */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-pink-300 bg-pink-100/90 text-pink-950 shadow-sm backdrop-blur-xs">
          <Bell className="h-5 w-5" strokeWidth={2.2} />
          <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-rose-500" />
        </button>
      </header>

      {/* Two stacked rectangles: Fridge & Pantry */}
      <section className="space-y-4">
        <div className="mx-auto mt-6 flex justify-center">
          <Image
            src="/closed-fridge.png"
            alt="Closed pink retro fridge"
            loading="eager"
            width={280}
            height={380}
            className="h-auto w-64 animate-pantry-breathe"
            priority/>
        </div>

        <div className="mx-auto mt-6 flex justify-center">
          <Image
            src="/closed-pantry.png"
            alt="Closed vintage pantry"
            width={380}
            height={480}
            className="h-auto w-80 animate-pantry-breathe"/>
        </div>

      </section>

      
    </main>
  );
}