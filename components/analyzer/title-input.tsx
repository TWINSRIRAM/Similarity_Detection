"use client"

import { useState } from "react"
import { Search, RotateCcw, Loader2, CheckCircle, Cpu, GitCompare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"
import { AnalysisStatus } from "./types"

interface TitleInputProps {
  onAnalyze: (title: string) => void
  onReset: () => void
  status: AnalysisStatus
  threshold: number
  onThresholdChange: (value: number) => void
}

const processingSteps = [
  { key: "preprocessing", label: "Preprocessing", icon: Cpu },
  { key: "embedding", label: "Embedding Generation", icon: Search },
  { key: "comparing", label: "Similarity Comparison", icon: GitCompare },
]

export function TitleInput({ onAnalyze, onReset, status, threshold, onThresholdChange }: TitleInputProps) {
  const [title, setTitle] = useState("")

  const isProcessing = status !== "idle" && status !== "complete"
  const isComplete = status === "complete"

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (title.trim() && !isProcessing) {
      onAnalyze(title.trim())
    }
  }

  const handleReset = () => {
    setTitle("")
    onReset()
  }

  const getStepStatus = (stepKey: string) => {
    const stepOrder = ["preprocessing", "embedding", "comparing", "complete"]
    const currentIndex = stepOrder.indexOf(status)
    const stepIndex = stepOrder.indexOf(stepKey)

    if (stepIndex < currentIndex || status === "complete") return "complete"
    if (stepIndex === currentIndex) return "active"
    return "pending"
  }

  return (
    <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>Enter Research Title</CardTitle>
        <CardDescription>
          Input your proposed research title for analysis
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Research Title</Label>
            <Textarea
              id="title"
              placeholder="e.g., Machine Learning Applications in Healthcare Diagnosis"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isProcessing}
              className="min-h-[120px] resize-none"
            />
          </div>

          <div className="flex gap-2">
            <Button
              type="submit"
              disabled={!title.trim() || isProcessing}
              className="flex-1 gap-2"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  Analyze Title
                </>
              )}
            </Button>
            {(isComplete || title) && (
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handleReset}
                disabled={isProcessing}
              >
                <RotateCcw className="h-4 w-4" />
                <span className="sr-only">Reset</span>
              </Button>
            )}
          </div>
        </form>

        {/* Processing Steps */}
        {(isProcessing || isComplete) && (
          <div className="space-y-3 rounded-lg border border-border/60 bg-secondary/30 p-4">
            <p className="text-sm font-medium">Analysis Progress</p>
            <div className="space-y-2">
              {processingSteps.map((step) => {
                const stepStatus = getStepStatus(step.key)
                return (
                  <div
                    key={step.key}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                      stepStatus === "active" && "bg-primary/10 text-primary",
                      stepStatus === "complete" && "text-muted-foreground",
                      stepStatus === "pending" && "text-muted-foreground/50"
                    )}
                  >
                    {stepStatus === "active" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : stepStatus === "complete" ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <step.icon className="h-4 w-4" />
                    )}
                    <span>{step.label}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Threshold Slider */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="threshold">Similarity Threshold</Label>
            <span className="text-sm font-medium text-muted-foreground">{threshold}%</span>
          </div>
          <Slider
            id="threshold"
            value={[threshold]}
            onValueChange={(value) => onThresholdChange(value[0])}
            min={50}
            max={95}
            step={5}
            className="py-2"
          />
          <p className="text-xs text-muted-foreground">
            Titles with similarity above this threshold will be flagged as similar.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
