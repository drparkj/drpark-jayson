import { Separator } from "@/components/ui/separator"
import { ArrowUpRight } from "lucide-react"

const publications = [
  {
    year: "2026",
    title: "The Fracturing of the Liberal Trade Order",
    venue: "Foreign Affairs",
    href: "#",
  },
  {
    year: "2025",
    title: "Industrial Policy and Great-Power Rivalry: Lessons from the Semiconductor Wars",
    venue: "International Security, Vol. 49, No. 3",
    href: "#",
  },
  {
    year: "2025",
    title: "Debt, Development, and the New Creditor Landscape in Sub-Saharan Africa",
    venue: "The Journal of Development Economics",
    href: "#",
  },
  {
    year: "2024",
    title: "After Hegemony Revisited: Cooperation Under Multipolarity",
    venue: "World Politics, Vol. 76, No. 2",
    href: "#",
  },
  {
    year: "2024",
    title: "Climate Finance and the Limits of Institutional Design",
    venue: "Global Environmental Politics",
    href: "#",
  },
]

export function Publications() {
  return (
    <section id="publications" className="mx-auto max-w-5xl px-6 py-16">
      <Separator className="mb-16" />
      <div className="flex flex-col gap-10 md:flex-row md:gap-16">
        <div className="shrink-0 md:w-48">
          <h2 className="font-serif text-2xl font-semibold text-foreground">
            Selected Work
          </h2>
        </div>
        <div className="flex-1">
          <ul className="divide-y divide-border">
            {publications.map((pub) => (
              <li key={pub.title}>
                <a
                  href={pub.href}
                  className="group flex items-start justify-between gap-4 py-5 transition-colors hover:bg-secondary/50 -mx-3 px-3 rounded-sm"
                >
                  <div className="flex-1">
                    <p className="text-base font-medium text-foreground group-hover:text-foreground/80 text-pretty">
                      {pub.title}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {pub.venue}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 pt-1">
                    <span className="text-xs text-muted-foreground">
                      {pub.year}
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
