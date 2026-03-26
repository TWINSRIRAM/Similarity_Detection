"use client"

import { useState } from "react"
import { TitleInput } from "./title-input"
import { AnalysisResults } from "./analysis-results"
import { AnalysisState } from "./types"

const mockSimilarTitles = [
  { title: "Machine Learning Applications in Healthcare Diagnosis Systems", similarity: 87 },
  { title: "Deep Learning Approaches for Medical Image Analysis", similarity: 72 },
  { title: "AI-Powered Diagnostic Tools in Modern Healthcare", similarity: 65 },
  { title: "Neural Networks for Disease Prediction and Prevention", similarity: 58 },
  { title: "Automated Medical Diagnosis Using Artificial Intelligence", similarity: 52 },
]

const mockSuggestions = [
  "Leveraging Transformer Models for Enhanced Healthcare Diagnostics: A Novel Approach",
  "Integrating Multi-Modal Deep Learning for Comprehensive Medical Diagnosis",
  "A Hybrid AI Framework for Real-Time Clinical Decision Support Systems",
  "Explainable Machine Learning Methods for Transparent Healthcare Analytics",
]

export function AnalyzerDashboard() {
  const [analysisState, setAnalysisState] = useState<AnalysisState>({
    status: "idle",
    title: "",
    similarityScore: 0,
    titleStatus: "unique",
    similarTitles: [],
    suggestions: [],
    threshold: 70,
  })

  const handleAnalyze = async (title: string) => {
    setAnalysisState((prev) => ({ ...prev, status: "preprocessing", title }))

    // Simulate preprocessing
    await new Promise((resolve) => setTimeout(resolve, 800))
    setAnalysisState((prev) => ({ ...prev, status: "embedding" }))

    // Simulate embedding generation
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setAnalysisState((prev) => ({ ...prev, status: "comparing" }))

    // Simulate comparison
    await new Promise((resolve) => setTimeout(resolve, 1200))

    // Mock results based on title content
    const maxSimilarity = mockSimilarTitles[0].similarity
    const titleStatus = maxSimilarity >= 85 ? "duplicate" : maxSimilarity >= analysisState.threshold ? "similar" : "unique"

    setAnalysisState((prev) => ({
      ...prev,
      status: "complete",
      similarityScore: maxSimilarity,
      titleStatus,
      similarTitles: mockSimilarTitles,
      suggestions: mockSuggestions,
    }))
  }

  const handleThresholdChange = (value: number) => {
    setAnalysisState((prev) => {
      const titleStatus =
        prev.similarityScore >= 85
          ? "duplicate"
          : prev.similarityScore >= value
          ? "similar"
          : "unique"
      return { ...prev, threshold: value, titleStatus }
    })
  }

  const handleReset = () => {
    setAnalysisState({
      status: "idle",
      title: "",
      similarityScore: 0,
      titleStatus: "unique",
      similarTitles: [],
      suggestions: [],
      threshold: analysisState.threshold,
    })
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
      <TitleInput
        onAnalyze={handleAnalyze}
        onReset={handleReset}
        status={analysisState.status}
        threshold={analysisState.threshold}
        onThresholdChange={handleThresholdChange}
      />
      <AnalysisResults state={analysisState} />
    </div>
  )
}
