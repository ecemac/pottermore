import { type RouteConfig, index, prefix, route } from "@react-router/dev/routes";

export default [index("routes/home.tsx"), ...prefix('characters', [index("routes/characters.tsx"), route("/:id", "routes/character.tsx")]), route("/spells", "routes/spells.tsx")] satisfies RouteConfig;
