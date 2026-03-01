import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-6 pb-12 pt-4">
      <Separator className="mb-8" />
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xs text-muted-foreground">
          {"Dr. Jayson Park. All rights reserved."}
        </p>
        <p className="text-xs text-muted-foreground">
          Center for International Strategic & Regional Relations
        </p>
      </div>
    </footer>
  )
}
