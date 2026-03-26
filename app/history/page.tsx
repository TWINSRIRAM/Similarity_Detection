import { Metadata } from "next"
import { HistoryList } from "@/components/history/history-list"

export const metadata: Metadata = {
  title: "History - TitleAI",
  description: "View your research title analysis history.",
}

export default function HistoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Analysis History</h1>
        <p className="mt-2 text-muted-foreground">
          View and manage your previous title analyses.
        </p>
      </div>
      <HistoryList />
    </div>
  )
}
