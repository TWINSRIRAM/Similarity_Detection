"use client"

import { useState } from "react"
import { CheckCircle, AlertTriangle, XCircle, Copy, Check, Download, Sparkles, FileText, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { AnalysisState, TitleStatus } from "./types"

interface AnalysisResultsProps {
  state: AnalysisState
}

const statusConfig: Record<TitleStatus, { icon: typeof CheckCircle; label: string; className: string }> = {
  unique: {
    icon: CheckCircle,
    label: "Unique",
    className: "bg-green-500/10 text-green-500 border-green-500/20",
  },
  similar: {
    icon: AlertTriangle,
    label: "Similar",
    className: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  },
  duplicate: {
    icon: XCircle,
    label: "Duplicate",
    className: "bg-red-500/10 text-red-500 border-red-500/20",
  },
}

export function AnalysisResults({ state }: AnalysisResultsProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)
  const [copiedSuggestion, setCopiedSuggestion] = useState<number | null>(null)

  const handleCopy = async (text: string, index: number, type: "title" | "suggestion") => {
    await navigator.clipboard.writeText(text)
    if (type === "title") {
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex(null), 2000)
    } else {
      setCopiedSuggestion(index)
      setTimeout(() => setCopiedSuggestion(null), 2000)
    }
  }

  const handleExport = () => {
    const report = {
      analyzedTitle: state.title,
      similarityScore: state.similarityScore,
      status: state.titleStatus,
      threshold: state.threshold,
      similarTitles: state.similarTitles,
      suggestions: state.suggestions,
      analyzedAt: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "title-analysis-report.json"
    a.click()
    URL.revokeObjectURL(url)
  }

  if (state.status === "idle") {
    return (
      <Card className="flex min-h-[400px] items-center justify-center border-border/40 bg-card/50 backdrop-blur-sm">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
            <BarChart3 className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium">No Analysis Yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Enter a research title to see the analysis results
          </p>
        </div>
      </Card>
    )
  }

  if (state.status !== "complete") {
    return (
      <Card className="flex min-h-[400px] items-center justify-center border-border/40 bg-card/50 backdrop-blur-sm">
        <div className="text-center">
          <div className="mx-auto mb-4 h-16 w-16 animate-pulse rounded-full bg-primary/20" />
          <h3 className="text-lg font-medium">Analyzing Title...</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Please wait while we process your research title
          </p>
        </div>
      </Card>
    )
  }

  const StatusIcon = statusConfig[state.titleStatus].icon

  return (
    <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle>Analysis Results</CardTitle>
          <CardDescription className="mt-1.5 max-w-lg truncate">
            {state.title}
          </CardDescription>
        </div>
        <Button variant="outline" size="sm" onClick={handleExport} className="gap-2">
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="similar" className="gap-2">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Similar Titles</span>
            </TabsTrigger>
            <TabsTrigger value="suggestions" className="gap-2">
              <Sparkles className="h-4 w-4" />
              <span className="hidden sm:inline">Suggestions</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-border/60 bg-secondary/30 p-4">
                <p className="text-sm text-muted-foreground">Status</p>
                <div className="mt-2 flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={cn("gap-1.5 px-3 py-1", statusConfig[state.titleStatus].className)}
                  >
                    <StatusIcon className="h-3.5 w-3.5" />
                    {statusConfig[state.titleStatus].label}
                  </Badge>
                </div>
              </div>
              <div className="rounded-lg border border-border/60 bg-secondary/30 p-4">
                <p className="text-sm text-muted-foreground">Highest Similarity</p>
                <p className="mt-2 text-2xl font-bold">{state.similarityScore}%</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Similarity Score</span>
                <span className="font-medium">{state.similarityScore}%</span>
              </div>
              <Progress
                value={state.similarityScore}
                className={cn(
                  "h-3",
                  state.titleStatus === "unique" && "[&>div]:bg-green-500",
                  state.titleStatus === "similar" && "[&>div]:bg-yellow-500",
                  state.titleStatus === "duplicate" && "[&>div]:bg-red-500"
                )}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0% (Unique)</span>
                <span>Threshold: {state.threshold}%</span>
                <span>100% (Duplicate)</span>
              </div>
            </div>

            <div className="rounded-lg border border-border/60 bg-secondary/30 p-4">
              <h4 className="font-medium">Analysis Summary</h4>
              <p className="mt-2 text-sm text-muted-foreground">
                {state.titleStatus === "unique" && (
                  <>Your research title appears to be unique. No significant matches were found in our database. You may proceed with confidence.</>
                )}
                {state.titleStatus === "similar" && (
                  <>Your title has similarities with existing research. Consider reviewing the similar titles and our AI suggestions for alternatives.</>
                )}
                {state.titleStatus === "duplicate" && (
                  <>High similarity detected with existing titles. We strongly recommend modifying your title. Check our suggestions for alternatives.</>
                )}
              </p>
            </div>
          </TabsContent>

          {/* Similar Titles Tab */}
          <TabsContent value="similar" className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Found {state.similarTitles.length} similar titles in our database
            </p>
            <div className="space-y-3">
              {state.similarTitles.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between gap-4 rounded-lg border border-border/60 bg-secondary/30 p-4"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm">{item.title}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Progress
                        value={item.similarity}
                        className={cn(
                          "h-1.5 w-24",
                          item.similarity >= 85 && "[&>div]:bg-red-500",
                          item.similarity >= 70 && item.similarity < 85 && "[&>div]:bg-yellow-500",
                          item.similarity < 70 && "[&>div]:bg-green-500"
                        )}
                      />
                      <span className="text-xs text-muted-foreground">{item.similarity}%</span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0"
                    onClick={() => handleCopy(item.title, index, "title")}
                  >
                    {copiedIndex === index ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    <span className="sr-only">Copy title</span>
                  </Button>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Suggestions Tab */}
          <TabsContent value="suggestions" className="space-y-4">
            <p className="text-sm text-muted-foreground">
              AI-generated alternative titles based on your topic
            </p>
            <div className="space-y-3">
              {state.suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between gap-4 rounded-lg border border-border/60 bg-secondary/30 p-4"
                >
                  <p className="min-w-0 flex-1 text-sm">{suggestion}</p>
                  <div className="flex shrink-0 gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleCopy(suggestion, index, "suggestion")}
                    >
                      {copiedSuggestion === index ? (
                        <Check className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                      <span className="sr-only">Copy suggestion</span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
