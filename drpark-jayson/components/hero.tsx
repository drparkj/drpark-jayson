import Image from "next/image"

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 md:py-24">
      <div className="flex flex-col-reverse items-start gap-10 md:flex-row md:items-center md:gap-16">
        {/* Text */}
        <div className="flex-1">
          <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl text-balance">
            Dr. Jayson Park
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            International Politics & Economy
          </p>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-foreground/80">
            Scholar, advisor, and public commentator. I study the intersection of
            geopolitics, trade policy, and institutional governance to make sense
            of an increasingly complex global order.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <a
              href="#publications"
              className="inline-flex items-center rounded-sm border border-foreground bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Read my work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-sm border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* Portrait */}
        <div className="relative h-64 w-64 shrink-0 overflow-hidden rounded-sm md:h-80 md:w-80">
          <Image
            src="/images/portrait.jpg"
            alt="Portrait photo — international politics and economy expert"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  )
}
