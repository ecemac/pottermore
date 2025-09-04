import CharacterCard from "~/components/CharacterCard";
import type { Route } from "./+types/characters";

export async function clientLoader() {
  const res = await fetch(`${import.meta.env.VITE_BASE_URL}/characters`);
  const data = await res.json();
  return data;
}

export default function Characters({ loaderData }: Route.ComponentProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {loaderData.map((character: ICharacter) => (
        <CharacterCard
          key={character.id}
          id={character.id}
          name={character.name}
          alternate_names={character.alternate_names}
          species={character.species}
          house={character.house}
          image={character.image}
        />
      ))}
    </div>
  );
}
