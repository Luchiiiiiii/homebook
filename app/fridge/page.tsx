import CloseFridgeDoor from "@/components/CloseFridgeDoor";
import FridgeBoard from "@/components/FridgeBoard";

export default function FridgePage() {
  return (
    <main className="min-h-screen bg-cover bg-center bg-fixed bg-pink-50 px-4 py-6">
      <header className="mx-auto flex w-full max-w-md items-center justify-between px-2">
        <div className="w-16 shrink-0">
          <CloseFridgeDoor />
        </div>

        <h1
          className="font-corinthia text-6xl text-pink-950"
          style={{
            paintOrder: "stroke fill",
            WebkitTextStroke: "8px #fff7ee",
            filter: "drop-shadow(0 2px 4px rgba(131, 24, 67, 0.2))",
          }}
        >
          Fridge
        </h1>

        <div className="w-16 shrink-0" />
      </header>

      <FridgeBoard />
    </main>
  );
}