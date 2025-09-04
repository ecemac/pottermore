import { Link } from "react-router";
import type { Route } from "./+types/home";
import { buttonVariants } from "~/components/ui/button";
import { WandSparkles } from "lucide-react";
import { cn } from "~/lib/utils";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div className="max-w-6xl m-auto py-16 flex justify-between items-center gap-x-8">
      <div className="flex flex-col">
        <h1 className="font-display text-3xl mb-16">Welcome Potterhead!</h1>
        <p className="text-lg mb-4">
          Here you can discover the magical characters, spells and more from the
          brilliant Harry Potter universe.
        </p>
        <p className="text-lg mb-4">
          Why don't you start learning more about the characters?
        </p>
        <Link
          to="/characters"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "text-midnight self-start"
          )}
        >
          To Characters
          <WandSparkles />
        </Link>
      </div>
      <div className="rounded-sm overflow-hidden">
        <img
          src="https://pm1.aminoapps.com/6217/328df5ee5fddb2f68131bade610d2a52cf9e1c42_hq.jpg"
          alt="HP Home"
        />
      </div>
    </div>
  );
}
