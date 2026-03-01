import { Separator } from "@/components/ui/separator"

const areas = [
  {
    title: "Geopolitics & Security",
    description:
      "Great-power competition, alliance structures, and the evolving security architecture in the Indo-Pacific, Europe, and the Middle East.",
  },
  {
    title: "International Trade Policy",
    description:
      "Multilateral trade governance, supply-chain resilience, industrial policy, and the future of the WTO and regional trade agreements.",
  },
  {
    title: "Emerging Market Economies",
    description:
      "Sovereign debt dynamics, institutional reform, capital flows, and the development trajectories of economies across Africa, Asia, and Latin America.",
  },
  {
    title: "Global Governance",
    description:
      "Reform of international institutions, climate finance, digital regulation, and the intersection of technology and international cooperation.",
  },
]

export function Expertise() {
  return (
    <section id="expertise" className="mx-auto max-w-5xl px-6 py-16">
      <Separator className="mb-16" />
      <div className="flex flex-col gap-10 md:flex-row md:gap-16">
        <div className="shrink-0 md:w-48">
          <h2 className="font-serif text-2xl font-semibold text-foreground">
            Expertise
          </h2>
        </div>
        <div className="flex-1">
          <ul className="grid gap-8 sm:grid-cols-2">
            {areas.map((area) => (
              <li key={area.title} className="space-y-2">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground">
                  {area.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {area.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
