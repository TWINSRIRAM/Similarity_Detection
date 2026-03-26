export type AnalysisStatus = "idle" | "preprocessing" | "embedding" | "comparing" | "complete"

export type TitleStatus = "unique" | "similar" | "duplicate"

export interface SimilarTitle {
  title: string
  similarity: number
}

export interface AnalysisState {
  status: AnalysisStatus
  title: string
  similarityScore: number
  titleStatus: TitleStatus
  similarTitles: SimilarTitle[]
  suggestions: string[]
  threshold: number
}
