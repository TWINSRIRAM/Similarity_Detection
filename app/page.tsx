import Link from "next/link"
import { ArrowRight, Brain, Search, Sparkles, FileText, Zap, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    icon: Search,
    title: "Semantic Similarity Detection",
    description: "Advanced NLP algorithms analyze the meaning and context of your research title against existing academic works.",
  },
  {
    icon: FileText,
    title: "Duplicate Title Detection",
    description: "Instantly identify exact or near-duplicate titles in our comprehensive database of academic publications.",
  },
  {
    icon: Sparkles,
    title: "AI Title Suggestions",
    description: "Get intelligent recommendations for unique, impactful research titles based on your topic and keywords.",
  },
]

const steps = [
  {
    step: "01",
    title: "Enter Your Title",
    description: "Input your proposed research title or topic into our analysis system.",
  },
  {
    step: "02",
    title: "AI Analysis",
    description: "Our AI processes your title using sentence transformers and semantic embeddings.",
  },
  {
    step: "03",
    title: "Get Results",
    description: "Receive detailed similarity scores, matches, and AI-generated alternative suggestions.",
  },
]

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/50 px-4 py-1.5 text-sm">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">Powered by Advanced NLP</span>
            </div>

            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              AI-Powered Research Title{" "}
              <span className="text-primary">Verification System</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
              Detect similarity and generate unique research titles using AI and NLP. 
              Ensure your academic work stands out with our intelligent analysis platform.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="gap-2">
                <Link href="/analyze">
                  Start Analyzing
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border/40 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Powerful Features
            </h2>
            <p className="mt-4 text-muted-foreground">
              Everything you need to verify and improve your research titles
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="border-border/40 bg-card/50 backdrop-blur-sm transition-colors hover:bg-card">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="border-t border-border/40">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-4 text-muted-foreground">
              Three simple steps to verify your research title
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {steps.map((item, index) => (
              <div key={item.step} className="relative">
                {index < steps.length - 1 && (
                  <div className="absolute left-1/2 top-12 hidden h-px w-full bg-gradient-to-r from-border to-transparent lg:block" />
                )}
                <div className="relative flex flex-col items-center text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-border/60 bg-card">
                    <span className="font-mono text-2xl font-bold text-primary">{item.step}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button asChild size="lg" className="gap-2">
              <Link href="/analyze">
                <Brain className="h-5 w-5" />
                Try It Now
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border/40 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-16 sm:px-16">
            <div className="relative mx-auto max-w-2xl text-center">
              <CheckCircle className="mx-auto h-12 w-12 text-primary-foreground/80" />
              <h2 className="mt-6 text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
                Ready to Verify Your Research Title?
              </h2>
              <p className="mt-4 text-lg text-primary-foreground/80">
                Join researchers worldwide who trust our AI-powered system for title verification.
              </p>
              <div className="mt-8">
                <Button asChild size="lg" variant="secondary" className="gap-2">
                  <Link href="/analyze">
                    Get Started Free
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
