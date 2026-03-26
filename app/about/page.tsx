import { Metadata } from "next"
import {
  Brain,
  Target,
  Lightbulb,
  Cpu,
  Database,
  GitBranch,
  Sparkles,
  FileSearch,
  Layers,
  ArrowRight,
  CheckCircle,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "About - TitleAI",
  description: "Learn about our AI-powered research title verification system.",
}

const technologies = [
  {
    icon: Brain,
    title: "Natural Language Processing",
    description: "Advanced NLP techniques for understanding semantic meaning and context in research titles.",
  },
  {
    icon: Layers,
    title: "Sentence Transformers",
    description: "State-of-the-art transformer models for generating high-quality sentence embeddings.",
  },
  {
    icon: GitBranch,
    title: "Cosine Similarity",
    description: "Mathematical approach to measure semantic similarity between title embeddings.",
  },
  {
    icon: Sparkles,
    title: "Generative AI",
    description: "Large language models for generating unique and relevant title suggestions.",
  },
]

const methodologySteps = [
  {
    step: "01",
    title: "Text Preprocessing",
    description: "Clean and normalize input text, removing special characters and standardizing format.",
  },
  {
    step: "02",
    title: "Embedding Generation",
    description: "Convert titles into high-dimensional vector representations using transformer models.",
  },
  {
    step: "03",
    title: "Similarity Calculation",
    description: "Compute cosine similarity scores between the input and database embeddings.",
  },
  {
    step: "04",
    title: "Threshold Comparison",
    description: "Compare similarity scores against configurable thresholds to classify results.",
  },
  {
    step: "05",
    title: "Suggestion Generation",
    description: "Generate alternative titles using generative AI based on the input topic.",
  },
]

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-16">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">About TitleAI</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
          An intelligent research title verification and recommendation system powered by advanced AI and NLP technologies.
        </p>
      </div>

      {/* Project Overview */}
      <section className="mb-16">
        <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <FileSearch className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl">Project Overview</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-muted-foreground">
              TitleAI is a comprehensive research title verification system designed to help researchers, 
              academics, and students ensure the uniqueness and quality of their research titles. 
              By leveraging cutting-edge artificial intelligence and natural language processing technologies, 
              our platform provides instant feedback on title similarity, identifies potential duplicates, 
              and generates intelligent alternative suggestions.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Problem & Solution */}
      <section className="mb-16 grid gap-6 md:grid-cols-2">
        <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10">
              <Target className="h-6 w-6 text-destructive" />
            </div>
            <CardTitle>Problem Statement</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                <span>Researchers often unknowingly create titles similar to existing works</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                <span>Manual title verification is time-consuming and unreliable</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                <span>Duplicate or similar titles can lead to rejection and academic issues</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                <span>Coming up with unique, impactful titles is challenging</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/10">
              <Lightbulb className="h-6 w-6 text-green-500" />
            </div>
            <CardTitle>Proposed Solution</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                <span>Automated semantic similarity detection using AI</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                <span>Instant comparison against comprehensive academic databases</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                <span>Configurable similarity thresholds for different use cases</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                <span>AI-powered title suggestions for alternatives</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Technologies */}
      <section className="mb-16">
        <h2 className="mb-8 text-2xl font-bold tracking-tight">Technologies Used</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.map((tech) => (
            <Card key={tech.title} className="border-border/40 bg-card/50 backdrop-blur-sm">
              <CardHeader className="pb-2">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <tech.icon className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg">{tech.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{tech.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* System Architecture */}
      <section className="mb-16">
        <h2 className="mb-8 text-2xl font-bold tracking-tight">System Architecture</h2>
        <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex flex-col items-center justify-center gap-4 py-8 md:flex-row md:gap-8">
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border/60 bg-secondary">
                  <FileSearch className="h-8 w-8 text-primary" />
                </div>
                <span className="text-sm font-medium">User Input</span>
              </div>
              <ArrowRight className="hidden h-6 w-6 text-muted-foreground md:block" />
              <div className="block h-6 w-px bg-border md:hidden" />
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border/60 bg-secondary">
                  <Cpu className="h-8 w-8 text-primary" />
                </div>
                <span className="text-sm font-medium">NLP Processing</span>
              </div>
              <ArrowRight className="hidden h-6 w-6 text-muted-foreground md:block" />
              <div className="block h-6 w-px bg-border md:hidden" />
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border/60 bg-secondary">
                  <Layers className="h-8 w-8 text-primary" />
                </div>
                <span className="text-sm font-medium">Embedding Model</span>
              </div>
              <ArrowRight className="hidden h-6 w-6 text-muted-foreground md:block" />
              <div className="block h-6 w-px bg-border md:hidden" />
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border/60 bg-secondary">
                  <Database className="h-8 w-8 text-primary" />
                </div>
                <span className="text-sm font-medium">Vector Database</span>
              </div>
              <ArrowRight className="hidden h-6 w-6 text-muted-foreground md:block" />
              <div className="block h-6 w-px bg-border md:hidden" />
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border/60 bg-secondary">
                  <Brain className="h-8 w-8 text-primary" />
                </div>
                <span className="text-sm font-medium">AI Analysis</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Methodology */}
      <section>
        <h2 className="mb-8 text-2xl font-bold tracking-tight">Methodology</h2>
        <div className="relative">
          {/* Vertical line for desktop */}
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent lg:block" />

          <div className="space-y-6">
            {methodologySteps.map((item, index) => (
              <div key={item.step} className="relative flex gap-6">
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border/60 bg-card">
                  <span className="font-mono text-sm font-bold text-primary">{item.step}</span>
                </div>
                <Card className="flex-1 border-border/40 bg-card/50 backdrop-blur-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{item.description}</CardDescription>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
