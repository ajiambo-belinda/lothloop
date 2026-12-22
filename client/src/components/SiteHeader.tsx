import { Link, NavLink } from "react-router-dom";

export function SiteHeader() {
  return (
    <header className="border-b border-clothloop-sand">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <Link className="flex items-center gap-3" to="/" aria-label="ClothLoop home">
          <span className="grid size-9 place-items-center rounded-full bg-clothloop-forest font-serif text-sm font-semibold text-white">
            CL
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight">
            clothloop<span className="text-clothloop-terracotta">.</span>
          </span>
        </Link>

        <nav
          className="flex flex-wrap items-center gap-1 text-xs sm:gap-2 sm:text-sm"
          aria-label="Main navigation"
        >
          <NavLink
            className={({ isActive }) =>
              `rounded-full px-3 py-2 transition-colors sm:px-4 ${
                isActive
                  ? "bg-clothloop-sand text-clothloop-forest"
                  : "text-[#66736a] hover:text-clothloop-ink"
              }`
            }
            to="/about"
          >
            About
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `rounded-full px-3 py-2 transition-colors sm:px-4 ${
                isActive
                  ? "bg-clothloop-sand text-clothloop-forest"
                  : "text-[#66736a] hover:text-clothloop-ink"
              }`
            }
            to="/occasions"
          >
            Occasions
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `rounded-full px-3 py-2 transition-colors sm:px-4 ${
                isActive
                  ? "bg-clothloop-sand text-clothloop-forest"
                  : "text-[#66736a] hover:text-clothloop-ink"
              }`
            }
            to="/discover"
          >
            Discover
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `rounded-full px-3 py-2 transition-colors sm:px-4 ${
                isActive
                  ? "bg-clothloop-sand text-clothloop-forest"
                  : "text-[#66736a] hover:text-clothloop-ink"
              }`
            }
            to="/how-it-works"
          >
            How it works
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `rounded-full px-3 py-2 transition-colors sm:px-4 ${
                isActive
                  ? "bg-clothloop-forest text-white"
                  : "bg-clothloop-forest text-white hover:bg-clothloop-forest-hover"
              }`
            }
            to="/studio"
          >
            Studio
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
