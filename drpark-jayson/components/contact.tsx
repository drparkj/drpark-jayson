import { Separator } from "@/components/ui/separator"
import { Mail } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-16">
      <Separator className="mb-16" />
      <div className="flex flex-col gap-10 md:flex-row md:gap-16">
        <div className="shrink-0 md:w-48">
          <h2 className="font-serif text-2xl font-semibold text-foreground">
            Contact
          </h2>
        </div>
        <div className="flex-1 space-y-6">
          <p className="max-w-lg text-base leading-relaxed text-foreground/80">
            For speaking engagements, media inquiries, or advisory work, please
            reach out through one of the channels below.
          </p>
          <div className="space-y-3">
            <a
              href="mailto:parkj0910@yahoo.com"
              className="group flex items-center gap-3 text-sm text-foreground transition-colors hover:text-muted-foreground"
            >
              <Mail className="h-4 w-4 text-muted-foreground" />
              parkj0910@yahoo.com
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
            <a
              href="#"
              className="text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="#"
              className="text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a
              href="#"
              className="text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
              target="_blank"
              rel="noopener noreferrer"
            >
              Threads
            </a>
            <a
              href="#"
              className="text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
              target="_blank"
              rel="noopener noreferrer"
            >
              X
            </a>
            <a
              href="#"
              className="text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Scholar
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
