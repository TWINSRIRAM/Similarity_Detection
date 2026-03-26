import { Brain } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Brain className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-semibold tracking-tight">TitleAI</span>
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              AI-powered research title verification and recommendation system using advanced NLP and semantic analysis.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Navigation</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="transition-colors hover:text-foreground">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/analyze" className="transition-colors hover:text-foreground">
                  Analyze
                </Link>
              </li>
              <li>
                <Link href="/history" className="transition-colors hover:text-foreground">
                  History
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-foreground">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Technologies</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Natural Language Processing</li>
              <li>Sentence Transformers</li>
              <li>Cosine Similarity</li>
              <li>Generative AI</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border/40 pt-8">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} TitleAI. Built for academic research verification.
          </p>
        </div>
      </div>
    </footer>
  )
}
