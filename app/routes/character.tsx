import type { Route } from "./+types/character";

export async function clientLoader({ params }: Route.LoaderArgs) {
  const res = await fetch(
    `${import.meta.env.VITE_BASE_URL}/character/${params.id}`
  );
  const data = await res.json();
  return data;
}

export default function Character({ loaderData }: Route.ComponentProps) {
  console.log(loaderData);
  return <h2>{loaderData[0].name}</h2>;
}
