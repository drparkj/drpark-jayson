import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Expertise } from "@/components/expertise"
import { Publications } from "@/components/publications"
import { Blog } from "@/components/blog"
import { Media } from "@/components/media"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Publications />
        <Blog />
        <Media />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
