import type { Route } from "./+types/spells";

export async function clientLoader() {
  const res = await fetch(`${import.meta.env.VITE_BASE_URL}/spells`);
  const data = await res.json();
  return data;
}

export default function Spells({ loaderData }: Route.ComponentProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {loaderData.map((spell: ISpell) => (
        <div
          key={spell.id}
          className="border border-parchment rounded-sm p-4 space-y-4"
        >
          <h2 className="font-display text-lg">{spell.name}</h2>
          <p>{spell.description}</p>
        </div>
      ))}
    </div>
  );
}
