const steps = [
  {
    number: "01",
    title: "Choose a photo",
    description: "Use a clear photo of an adult who has agreed to its use.",
  },
  {
    number: "02",
    title: "Pick a piece",
    description: "Add a formalwear photo and name the piece you want to try on.",
  },
  {
    number: "03",
    title: "See the look",
    description: "Review an AI-generated preview for work or your next special occasion.",
  },
];

export function HowItWorksPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-xs font-medium tracking-[0.18em] text-[#82907f]">
        HOW IT WORKS
      </p>
      <h1 className="mt-3 max-w-2xl font-serif text-4xl tracking-tight sm:text-5xl">
        Picture your formalwear look in three steps.
      </h1>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {steps.map((step) => (
          <article
            className="rounded-2xl border border-clothloop-sand bg-clothloop-surface/80 p-6"
            key={step.number}
          >
            <p className="text-xs font-medium tracking-widest text-[#84966f]">
              {step.number}
            </p>
            <h2 className="mt-5 font-serif text-xl">{step.title}</h2>
            <p className="mt-2 text-sm leading-6 text-[#748076]">
              {step.description}
            </p>
          </article>
        ))}
      </div>

      <aside className="mt-8 rounded-2xl border border-clothloop-sand bg-clothloop-sage/15 p-6 text-sm leading-6 text-[#526c57]">
        ClothLoop is for responsible try-ons: use only an adult’s photo when
        they have consented. Photos are sent to Clothsy only when you submit;
        this demo has no account, and the result link is temporary. AI previews
        are visualizations, not guarantees of fit or color.
      </aside>
    </main>
  );
}
