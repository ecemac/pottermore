import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { cn } from "~/lib/utils";
import { buttonVariants } from "./ui/button";

type CharacterCardType = {
  id: string;
  name: string;
  alternate_names: string[];
  species: string;
  house: string;
  image: string;
};

export default function CharacterCard({
  id,
  name,
  alternate_names,
  species,
  house,
  image,
}: CharacterCardType) {
  const houseBgMap = {
    Gryffindor: "border-gryffindor",
    Slytherin: "border-slytherin",
    Ravenclaw: "border-ravenclaw",
    Hufflepuff: "border-hufflepuff",
  } as const;

  const borderColor =
    houseBgMap[house as keyof typeof houseBgMap] ?? "border-gray-500";

  return (
    <div
      className={cn(
        "border-2 bg-midnight text-parchment rounded-sm p-4 flex justify-between space-x-4",
        borderColor
      )}
    >
      <div className="flex flex-col justify-between">
        <div className="mb-6">
          <h2 className="font-display text-lg mb-6">{name}</h2>
          {alternate_names.length > 0 && (
            <p className="mb-2">Also known as: {alternate_names.join(", ")}</p>
          )}
          <p className="capitalize mb-2">{species}</p>
          <p>{house}</p>
        </div>

        <Link
          to={`/characters/${id}`}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "text-midnight self-start"
          )}
        >
          Details <ArrowRight size={16} />
        </Link>
      </div>
      <img
        src={image}
        alt={name}
        className="w-[160px] h-[220px] object-cover rounded-sm"
      />
    </div>
  );
}
