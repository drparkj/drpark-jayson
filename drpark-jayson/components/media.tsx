import { Separator } from "@/components/ui/separator"
import { ArrowUpRight } from "lucide-react"

const appearances = [
  {
    date: "Jan 2026",
    title: "The New Geography of Power",
    outlet: "BBC World Service",
    type: "Radio Interview",
    href: "#",
  },
  {
    date: "Dec 2025",
    title: "Is Globalisation Over? A Debate",
    outlet: "Chatham House",
    type: "Panel Discussion",
    href: "#",
  },
  {
    date: "Nov 2025",
    title: "Trade Policy After the U.S. Election",
    outlet: "The Financial Times",
    type: "Op-Ed",
    href: "#",
  },
  {
    date: "Sep 2025",
    title: "Emerging Markets and the Dollar Dilemma",
    outlet: "Bloomberg TV",
    type: "Television",
    href: "#",
  },
]

export function Media() {
  return (
    <section id="media" className="mx-auto max-w-5xl px-6 py-16">
      <Separator className="mb-16" />
      <div className="flex flex-col gap-10 md:flex-row md:gap-16">
        <div className="shrink-0 md:w-48">
          <h2 className="font-serif text-2xl font-semibold text-foreground">
            Media
          </h2>
        </div>
        <div className="flex-1">
          <ul className="divide-y divide-border">
            {appearances.map((item) => (
              <li key={item.title}>
                <a
                  href={item.href}
                  className="group flex items-start justify-between gap-4 py-5 transition-colors hover:bg-secondary/50 -mx-3 px-3 rounded-sm"
                >
                  <div className="flex-1">
                    <p className="text-base font-medium text-foreground group-hover:text-foreground/80 text-pretty">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.outlet}
                      <span className="mx-1.5 text-border">{"/"}</span>
                      {item.type}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 pt-1">
                    <span className="text-xs text-muted-foreground">
                      {item.date}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
