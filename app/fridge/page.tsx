import CloseFridgeDoor from "@/components/CloseFridgeDoor";
import FridgeBoard from "@/components/FridgeBoard";

export default function FridgePage() {
  return (
    <main
      className="min-h-screen bg-[#f3dce3] bg-fixed px-4 py-6"
      style={{
        backgroundImage: [
          "radial-gradient(rgba(255, 255, 255, 0.72) 1.35px, transparent 1.35px)",
          "radial-gradient(rgba(219, 134, 158, 0.22) 1.35px, transparent 1.35px)",
          "radial-gradient(circle at top, #fff5f8 0%, #f1d4dd 58%, #e4bfd0 100%)",
        ].join(", "),
        backgroundSize: "22px 22px, 22px 22px, 100% 100%",
        backgroundPosition: "0 0, 11px 11px, 0 0",
      }}
    >
      <header className="mx-auto flex w-full max-w-md items-center justify-between px-2">
        <div className="w-16 shrink-0">
          <CloseFridgeDoor key="fridge-back-door" />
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