import { Link } from "react-router-dom";

export function HomePage() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:min-h-[650px] md:grid-cols-2 md:py-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-clothloop-sand bg-clothloop-surface/80 px-3 py-2 text-xs font-medium tracking-wide text-[#526c57]">
            <span className="size-2 rounded-full bg-clothloop-terracotta" />
            A fitting room for work and occasions
          </p>

          <h1 className="mt-7 max-w-xl font-serif text-5xl leading-[1.08] tracking-tight sm:text-6xl">
            Find your look.
            <span className="block font-normal italic text-clothloop-forest">
              Feel ready for what’s next.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-[#69766c]">
            Choosing an outfit for work or a special event? Preview formalwear
            on yourself with AI before you decide. A little more confidence for
            whatever is on your calendar.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              className="inline-flex items-center gap-3 rounded-full bg-clothloop-forest px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-clothloop-forest-hover"
              to="/discover"
            >
              Explore formal looks
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              className="text-sm font-medium text-clothloop-forest underline underline-offset-4 hover:text-clothloop-forest-hover"
              to="/how-it-works"
            >
              See how it works
            </Link>
          </div>

          <p className="mt-5 text-xs text-[#8a948b]">
            No account needed. Your photos are sent only when you start a try-on.
          </p>
        </div>

        <figure className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] bg-clothloop-sand shadow-xl shadow-[#314a3215]">
          <img
            className="absolute inset-0 h-full w-full object-cover object-center"
            src="/formalwear-hero.jpg"
            alt="A woman wearing a red blazer over a black outfit on a city street"
            width={1200}
            height={1800}
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#20372a]/35 via-transparent to-[#20372a]/75"
            aria-hidden="true"
          />
          <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-3 text-[10px] font-medium tracking-[0.14em] text-white sm:inset-x-6 sm:top-6">
            <span className="rounded-full border border-white/35 bg-[#20372a]/25 px-3 py-2 backdrop-blur-sm">
              CLOTHLOOP STUDIO
            </span>
            <span className="text-right">FORMAL WEAR, PERSONALIZED</span>
          </div>
          <figcaption className="absolute inset-x-5 bottom-5 text-white sm:inset-x-6 sm:bottom-6">
            <p className="text-[10px] font-medium tracking-[0.16em] text-white/75">
              YOUR NEXT OCCASION
            </p>
            <p className="mt-1 font-serif text-2xl">
              Picture yourself in the moment.
            </p>
          </figcaption>
        </figure>
      </section>

      <section className="border-y border-clothloop-sand bg-clothloop-surface/50">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#82907f]">
              WHY CLOTHLOOP
            </p>
            <h2 className="mt-3 max-w-md font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
              Your next occasion deserves a personal fitting room.
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <article>
              <span className="grid size-10 place-items-center rounded-full bg-[#f2e7dc] font-serif text-lg text-clothloop-forest">
                01
              </span>
              <h3 className="mt-4 font-medium text-[#304936]">Picture it on you</h3>
              <p className="mt-2 text-sm leading-6 text-[#748076]">
                Preview a work outfit or event look on yourself before you
                choose what to wear.
              </p>
            </article>
            <article>
              <span className="grid size-10 place-items-center rounded-full bg-[#f2e7dc] font-serif text-lg text-clothloop-forest">
                02
              </span>
              <h3 className="mt-4 font-medium text-[#304936]">Choose with confidence</h3>
              <p className="mt-2 text-sm leading-6 text-[#748076]">
                See an AI visualization of a formalwear piece as part of your
                look for the day.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col items-start gap-5 px-6 py-14 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[#82907f]">
            YOUR NEXT OCCASION
          </p>
          <h2 className="mt-2 font-serif text-3xl tracking-tight">
            Ready to see how it looks?
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#748076]">
            Bring a photo of yourself and the formalwear piece you’re
            considering. We’ll create a temporary AI preview for you.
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
