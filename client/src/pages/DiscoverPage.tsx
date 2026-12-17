import { useState } from "react";
import { Link } from "react-router-dom";

const categories = ["All looks", "Workwear", "Tailoring", "Eventwear", "Dresses"] as const;
type Category = (typeof categories)[number];
type LookCategory = Exclude<Category, "All looks">;
type GarmentShape = "jacket" | "coat" | "dress" | "shirt" | "trousers";

const formalLooks: {
  name: string;
  category: LookCategory;
  detail: string;
  shape: GarmentShape;
  color: string;
  background: string;
}[] = [
  {
    name: "Tailored charcoal blazer",
    category: "Workwear",
    detail: "A polished layer for meetings and more.",
    shape: "jacket",
    color: "#58616a",
    background: "bg-[#e7e9e9]",
  },
  {
    name: "Ivory occasion blouse",
    category: "Workwear",
    detail: "A graceful look for a full day out.",
    shape: "shirt",
    color: "#e5ddcb",
    background: "bg-[#f0ece2]",
  },
  {
    name: "Classic tailored trousers",
    category: "Tailoring",
    detail: "A versatile foundation for formal looks.",
    shape: "trousers",
    color: "#4c5664",
    background: "bg-[#e5e9ef]",
  },
  {
    name: "Emerald evening dress",
    category: "Dresses",
    detail: "A statement silhouette for a special night.",
    shape: "dress",
    color: "#557866",
    background: "bg-[#e4ede7]",
  },
  {
    name: "Midnight event jacket",
    category: "Eventwear",
    detail: "A sharp finishing touch for an occasion.",
    shape: "coat",
    color: "#343d4a",
    background: "bg-[#e4e6eb]",
  },
  {
    name: "Warm camel formal coat",
    category: "Tailoring",
    detail: "A refined layer for cooler days and evenings.",
    shape: "coat",
    color: "#ad8b65",
    background: "bg-[#eee8df]",
  },
];

function GarmentIllustration({
  shape,
  color,
}: {
  shape: GarmentShape;
  color: string;
}) {
  const garmentPath = {
    jacket:
      "m72 29-31 13L18 78l27 19 18-20v112h74V77l18 20 27-19-23-36-31-13-18 16H90L72 29z",
    coat:
      "m72 24-31 14L18 76l27 20 18-20v115h74V76l18 20 27-20-23-38-31-14-18 18H90L72 24z",
    dress:
      "M72 26h56l13 22 22 17-11 24-15-10 14 112H49L63 79 48 89 37 65l22-17 13-22z",
    shirt:
      "m73 30-30 12L19 77l26 19 18-19v112h74V77l18 19 26-19-24-35-30-12-17 16H90L73 30z",
    trousers: "M57 30h106l-8 165h-43l-10-93-11 93H49L57 30z",
  }[shape];

  return (
    <svg
      className="h-44 w-44 drop-shadow-sm transition-transform duration-300 group-hover:-translate-y-1"
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={garmentPath}
        fill={color}
        stroke="#344a3c"
        strokeOpacity=".2"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {shape !== "trousers" && (
        <path
          d="M91 46v136"
          stroke="#344a3c"
          strokeOpacity=".24"
          strokeWidth="2"
        />
      )}
      {(shape === "jacket" || shape === "coat") && (
        <>
          <circle cx="102" cy="82" r="2" fill="#f7f6f1" />
          <circle cx="102" cy="104" r="2" fill="#f7f6f1" />
          <circle cx="102" cy="126" r="2" fill="#f7f6f1" />
        </>
      )}
    </svg>
  );
}

export function DiscoverPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All looks");
  const [search, setSearch] = useState("");
  const normalizedSearch = search.trim().toLowerCase();
  const visibleLooks = formalLooks.filter((look) => {
    const matchesCategory =
      activeCategory === "All looks" || look.category === activeCategory;
    const matchesSearch =
      !normalizedSearch ||
      `${look.name} ${look.category} ${look.detail}`
        .toLowerCase()
        .includes(normalizedSearch);
    return matchesCategory && matchesSearch;
  });

  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 pb-10 pt-16 sm:pt-20">
        <p className="text-xs font-medium tracking-[0.18em] text-[#82907f]">
          THE CLOTHLOOP EDIT
        </p>
        <div className="mt-3 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="max-w-2xl font-serif text-4xl tracking-tight sm:text-5xl">
              Explore formal looks.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#748076]">
              Explore workwear and event looks, then choose a formalwear piece
              you’d like to try. ClothLoop helps you picture the complete look.
            </p>
          </div>
          <label className="w-full sm:max-w-xs">
            <span className="sr-only">Search style ideas</span>
            <input
              className="h-11 w-full rounded-full border border-clothloop-sand bg-clothloop-surface px-4 text-sm outline-none transition placeholder:text-[#a0a9a0] focus:border-clothloop-sage focus:ring-2 focus:ring-clothloop-sage/20"
              type="search"
              placeholder="Search style ideas"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
        </div>

        <div
          className="mt-8 flex gap-2 overflow-x-auto pb-2"
          aria-label="Filter by formalwear category"
        >
          {categories.map((category) => (
            <button
              className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${
                activeCategory === category
                  ? "bg-clothloop-forest text-white"
                  : "border border-clothloop-sand bg-clothloop-surface text-[#617064] hover:border-clothloop-sage"
              }`}
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="font-serif text-2xl">Work and occasion style ideas</h2>
          <span className="text-xs text-[#879188]">
            {visibleLooks.length} {visibleLooks.length === 1 ? "idea" : "ideas"}
          </span>
        </div>

        {visibleLooks.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleLooks.map((look, index) => (
              <article
                className="group overflow-hidden rounded-2xl border border-clothloop-sand bg-clothloop-surface"
                key={look.name}
              >
                <div
                  className={`relative grid aspect-[4/3] place-items-center overflow-hidden ${look.background}`}
                >
                  <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/75 px-3 py-1 text-[10px] font-medium tracking-[0.14em] text-[#526c57]">
                    FORMAL LOOK {String(index + 1).padStart(2, "0")}
                  </span>
                  <GarmentIllustration shape={look.shape} color={look.color} />
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-medium tracking-[0.16em] text-[#82907f]">
                    {look.category.toUpperCase()}
                  </p>
                  <h3 className="mt-2 font-serif text-xl text-[#294534]">
                    {look.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#748076]">{look.detail}</p>
                  <Link
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#496c50] underline underline-offset-4 hover:text-[#294a38]"
                    to={`/studio?garment=${encodeURIComponent(look.name)}`}
                  >
                    Try this look
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-[#cbd7c5] bg-white/60 px-6 py-12 text-center text-sm text-[#748076]">
            No style ideas match that search. Try another name or category.
          </p>
        )}

        <aside className="mt-8 rounded-2xl border border-[#dfe4d8] bg-[#edf1e8] p-5 text-sm leading-6 text-[#526c57]">
          These are illustrative style ideas, not products for sale. Choose a
          look to open the studio, then upload a photo of the formalwear piece
          you want to try.
        </aside>
      </section>
    </main>
  );
}
