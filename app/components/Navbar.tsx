import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <header className="p-4 flex items-center justify-between gap-8 w-xl">
      <span className="font-display text-4xl text-gold">Potterhead</span>
      <nav className="flex gap-4 text-lg">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${isActive ? "underline underline-offset-8" : ""}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/characters"
          className={({ isActive }) =>
            `${isActive ? "underline underline-offset-8" : ""}`
          }
        >
          Characters
        </NavLink>
        <NavLink
          to="/spells"
          className={({ isActive }) =>
            `${isActive ? "underline underline-offset-8" : ""}`
          }
        >
          Spells
        </NavLink>
      </nav>
    </header>
  );
}
