import { Link } from "react-router-dom";

const principles = [
  {
    number: "01",
    title: "Made for meaningful moments",
    description:
      "Explore formalwear for workdays, interviews, celebrations, and the occasions that matter to you.",
  },
  {
    number: "02",
    title: "A preview, not a promise",
    description:
      "AI helps you visualize a look. It can’t guarantee a garment’s fit, color, fabric, or real-world appearance.",
  },
  {
    number: "03",
    title: "A guest-first experience",
    description:
      "Try the studio without an account. Photos are sent to Clothsy for processing only when you submit.",
  },
];

export function AboutPage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 pb-14 pt-16 sm:pt-20">
        <p className="text-xs font-medium tracking-[0.18em] text-[#82907f]">
          ABOUT CLOTHLOOP
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
          Formalwear, with a more personal point of view.
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-[#748076] sm:text-base">
          ClothLoop is a virtual try-on experience for choosing what to wear to
          work or a special occasion. Upload a photo of yourself and a garment
          to see a temporary AI-generated preview before you decide on your look.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            className="inline-flex items-center gap-3 rounded-full bg-clothloop-forest px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-clothloop-forest-hover"
            to="/studio"
          >
            Visit the studio
            <span aria-hidden="true">→</span>
          </Link>
          <Link
            className="text-sm font-medium text-clothloop-forest underline underline-offset-4 hover:text-clothloop-forest-hover"
            to="/how-it-works"
          >
            How it works
          </Link>
        </div>
      </section>

      <section className="border-y border-clothloop-sand bg-clothloop-surface/50">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <p className="text-xs font-medium tracking-[0.18em] text-[#82907f]">
            WHAT GUIDES THE EXPERIENCE
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {principles.map((principle) => (
              <article
                className="rounded-2xl border border-clothloop-sand bg-clothloop-surface p-6"
                key={principle.number}
              >
                <p className="text-xs font-medium tracking-widest text-[#84966f]">
                  {principle.number}
                </p>
                <h2 className="mt-4 font-serif text-xl text-[#294534]">
                  {principle.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#748076]">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-2xl bg-[#e9e9df] p-6 sm:p-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[#526c57]">
            HOW IT’S BUILT
          </p>
          <h2 className="mt-3 font-serif text-2xl">A focused virtual try-on flow</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-[#617064]">
            The website uses React and TypeScript. An Express server receives
            the selected images and calls the Clothsy AI API, keeping the API
            key out of the browser. The preview is returned as a temporary
            result link.
          </p>
        </div>
      </section>
    </main>
  );
}
