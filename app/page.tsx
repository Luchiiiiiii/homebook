const items = [
  { id: 1, name: "Milk", quantity: 1 },
  { id: 2, name: "Eggs", quantity: 12 },
  { id: 3, name: "Spinach", quantity: 1 },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="text-2xl font-bold">My Fridge</h1>
      <ul className="mt-4 space-y-2">
        {items.map((item) => (
          <li key={item.id} className="rounded-lg border p-3">
            {item.name} × {item.quantity}
          </li>
        ))}
      </ul>
    </main>
  );
}