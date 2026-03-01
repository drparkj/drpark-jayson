import { Separator } from "@/components/ui/separator"

export function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-16">
      <Separator className="mb-16" />
      <div className="flex flex-col gap-10 md:flex-row md:gap-16">
        <div className="shrink-0 md:w-48">
          <h2 className="font-serif text-2xl font-semibold text-foreground">
            About
          </h2>
        </div>
        <div className="flex-1 space-y-5 text-base leading-relaxed text-foreground/80">
          <p>
            I am an international political scientist specializing in global
            political economy, security strategies, and foreign affairs. Holding
            a Ph.D. in international politics, I have built a distinguished
            career at the intersection of scholarship and policy. I previously
            served as a senior fellow at the East-West Center and Center for
            Strategic & Regional Relations, where I contributed to research on
            international security and regional cooperation.
          </p>
          <p>
            In addition, I have advised government departments as an
            international relations representative, shaping policy approaches to
            emerging global challenges. My expertise spans from geopolitical
            competition and economic strategy to the transformative impact of
            technology on world affairs.
          </p>
          <p>
            I am the author of{" "}
            <em>
              {"Eyes of a Typhoon: From Regional Conflicts to Global Security Crisis"}
            </em>{" "}
            and{" "}
            <em>
              {"Transcending Frontiers: Navigating the AI Revolution in Global Geopolitics"}
            </em>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
