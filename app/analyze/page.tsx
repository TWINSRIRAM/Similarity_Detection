import { Metadata } from "next"
import { AnalyzerDashboard } from "@/components/analyzer/analyzer-dashboard"

export const metadata: Metadata = {
  title: "Analyze - TitleAI",
  description: "Analyze your research title for similarity and get AI-powered suggestions.",
}

export default function AnalyzePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Title Analyzer</h1>
        <p className="mt-2 text-muted-foreground">
          Enter your research title to check for similarity and get AI-powered suggestions.
        </p>
      </div>
      <AnalyzerDashboard />
    </div>
  )
}
