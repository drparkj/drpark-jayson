import { Separator } from "@/components/ui/separator"
import { ArrowUpRight } from "lucide-react"

const posts = [
  {
    date: "Jul 2023",
    title:
      "Revitalizing European Defense: NATO's Transformations and Prospects for Strengthening Regional Security",
    summary:
      "In the face of mounting challenges, European defense finds itself in a state of disarray. While the conflict in Ukraine has recently refocused attention on defense matters, the European nations have yet to tackle the deep-seated fragmentation that plagues their defense capabilities.",
    href: "https://jaysonpark.blogspot.com/2023/07/revitalizing-european-defense-natos.html",
  },
  {
    date: "Jun 2023",
    title: "Unveiling the Ripples of a Weakening Currency",
    summary:
      "In the realm of global finance, currency fluctuations can send shockwaves through economies, and Japan is no exception. The recent depreciation of the yen has garnered significant attention, raising concerns about its economic impacts and prospects.",
    href: "https://jaysonpark.blogspot.com/2023/06/unveiling-ripples-of-weakening-currency.html",
  },
  {
    date: "Jun 2023",
    title: "The Middle East in Crisis: Can the Peace Process Be Saved?",
    summary:
      "The Middle East is a region marred by perpetual turmoil, where conflicts and tensions seem to be the norm rather than the exception. As the world watches the ongoing crises unfold, there is an urgent need to address the pressing question: Can the peace process be saved?",
    href: "https://jaysonpark.blogspot.com/2023/06/the-middle-east-in-crisis-can-peace.html",
  },
  {
    date: "Jun 2023",
    title:
      "The World Economy's Broad-Based Slowdown: Navigating the Stormy Seas",
    summary:
      "As the world grapples with the aftermath of a global pandemic, the resilience of the global economy has been put to the test. Multiple shocks, including soaring inflation, a slowdown in China, and negative spillovers from the war in Ukraine, have converged to challenge the fragile economic recovery.",
    href: "https://jaysonpark.blogspot.com/2023/06/the-world-economys-broad-based-slowdown.html",
  },
  {
    date: "Jun 2023",
    title:
      "Eyes of a Typhoon: From Regional Conflicts to Global Security Crisis",
    summary:
      "This book has highlighted the potential of regional conflicts to escalate and cause a crisis to global security. The cases of conflict in the Middle East, Africa, and Asia demonstrate that regional conflicts can have devastating consequences, including displacement of people, economic devastation, and political instability.",
    href: "https://jaysonpark.blogspot.com/2023/06/eyes-of-typhoon-from-regional-conflicts.html",
  },
  {
    date: "Jun 2023",
    title: "Post-Russian Chaos: Putin's Card",
    summary:
      "Analyzing Putin's prospects in the war with Ukraine amidst the Wagner mercenary rebellion. In a whirlwind of events that unfolded over a span of just over a day, Russia found itself thrown into disarray as Yevgeny Prigozhin launched and subsequently halted an armed rebellion.",
    href: "https://jaysonpark.blogspot.com/2023/06/post-russian-chaos-putins-card.html",
  },
]

export function Blog() {
  return (
    <section id="blog" className="mx-auto max-w-5xl px-6 py-16">
      <Separator className="mb-16" />
      <div className="flex flex-col gap-10 md:flex-row md:gap-16">
        <div className="shrink-0 md:w-48">
          <h2 className="font-serif text-2xl font-semibold text-foreground">
            Blog
          </h2>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            Explore the full archive of insights and analysis at{" "}
            <a
              href="https://jaysonpark.blogspot.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
            >
              {"Jayson's Civitas"}
            </a>
            .
          </p>
        </div>
        <div className="flex-1">
          <ul className="divide-y divide-border">
            {posts.map((post) => (
              <li key={post.title}>
                <a
                  href={post.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 py-5 transition-colors hover:bg-secondary/50 -mx-3 px-3 rounded-sm"
                >
                  <div className="flex-1">
                    <p className="text-base font-medium text-foreground group-hover:text-foreground/80 text-pretty">
                      {post.title}
                    </p>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {post.summary}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 pt-1">
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {post.date}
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
