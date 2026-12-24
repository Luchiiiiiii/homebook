import { Corinthia } from "next/font/google";

const corinthia = Corinthia({
  weight: "700",
  
});

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen max-w-sm bg-neutral-50 p-4 color">
      <header className="mb-6">
        <h1 className={`${corinthia.className} text-4xl font-bold text-fuchsia-900`}>Homebook</h1>
      </header>

      <div className="mx-auto mt-6 h-96 w-60 rounded-3xl border-2 border-pink-300 bg-pink-200 shadow-md"></div>

      {/* Two stacked rectangles: Fridge & Pantry */}
      <section className="space-y-4">
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-neutral-900">Fridge</h2>
          <p className="mt-1 text-sm text-neutral-500">3 items</p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-neutral-900">Pantry</h2>
          <p className="mt-1 text-sm text-neutral-500">0 items</p>
        </div>
      </section>

      {/* Notebook-style Shopping List */}
      <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-amber-900">Shopping List</h2>

        <ul className="mt-3 divide-y divide-amber-200/80 border-t border-b border-amber-200/80">
          <li className="py-2.5 text-sm text-neutral-800">Milk</li>
          <li className="py-2.5 text-sm text-neutral-800">Eggs</li>
          <li className="py-2.5 text-sm text-neutral-400">Add an item...</li>
          <li className="h-10" />
          <li className="h-10" />
        </ul>
      </section>
    </main>
  );
}