import { Link } from "react-router-dom";

const occasions = [
  {
    number: "01",
    title: "The workday",
    description:
      "Picture a polished layer or a coordinated outfit before you choose what to wear to the office.",
    prompt: "Start with the dress code, then make the look your own.",
  },
  {
    number: "02",
    title: "An interview",
    description:
      "Explore a professional look that helps you feel prepared for an important conversation.",
    prompt: "Choose something that feels comfortable and like you.",
  },
  {
    number: "03",
    title: "A wedding or celebration",
    description:
      "Consider the event, venue, and dress code while you imagine a look for the occasion.",
    prompt: "Let the invitation guide you; your style is still yours.",
  },
  {
    number: "04",
    title: "A milestone moment",
    description:
      "For a graduation, presentation, or special dinner, preview an outfit before the day arrives.",
    prompt: "Think about how you want to feel in the moment.",
  },
];

export function OccasionsPage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-16 sm:pt-20">
        <p className="text-xs font-medium tracking-[0.18em] text-[#82907f]">
          THE OCCASION GUIDE
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight sm:text-5xl">
          Dress for what’s next.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-[#748076] sm:text-base">
          Workdays, interviews, celebrations: start with the moment, explore
          your options, and use an AI preview to imagine the look on you.
        </p>
        <Link
          className="mt-7 inline-flex items-center gap-3 rounded-full bg-clothloop-forest px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-clothloop-forest-hover"
          to="/discover"
        >
          Explore formal looks
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      <section className="border-y border-clothloop-sand bg-clothloop-surface/50">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-4 md:grid-cols-2">
            {occasions.map((occasion) => (
              <article
                className="rounded-2xl border border-clothloop-sand bg-clothloop-surface p-6 sm:p-7"
                key={occasion.number}
              >
                <p className="text-xs font-medium tracking-widest text-[#84966f]">
                  {occasion.number}
                </p>
                <h2 className="mt-4 font-serif text-2xl text-[#294534]">
                  {occasion.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#748076]">
                  {occasion.description}
                </p>
                <p className="mt-4 border-l-2 border-[#b8c6ae] pl-3 text-sm leading-6 text-[#526c57]">
                  {occasion.prompt}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-14 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[#82907f]">
            MAKE IT PERSONAL
          </p>
          <h2 className="mt-2 font-serif text-3xl tracking-tight">
            Have an outfit in mind?
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#748076]">
            Choose a style idea or upload a formalwear photo of your own. The
            preview is for visualization, not a guarantee of fit or color.
          </p>
        </div>
        <Link
          className="inline-flex shrink-0 items-center gap-3 rounded-full bg-clothloop-forest px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-clothloop-forest-hover"
          to="/studio"
        >
          Open the studio
          <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}
