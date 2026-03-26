"use client"

import { useState, useMemo } from "react"
import { Search, Filter, CheckCircle, AlertTriangle, XCircle, Calendar, Percent, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

type TitleStatus = "unique" | "similar" | "duplicate"

interface HistoryItem {
  id: string
  title: string
  status: TitleStatus
  similarityScore: number
  date: string
}

const mockHistory: HistoryItem[] = [
  {
    id: "1",
    title: "Machine Learning Applications in Healthcare Diagnosis Systems",
    status: "similar",
    similarityScore: 87,
    date: "2024-03-15T10:30:00Z",
  },
  {
    id: "2",
    title: "Blockchain Technology for Secure Medical Records Management",
    status: "unique",
    similarityScore: 32,
    date: "2024-03-14T14:22:00Z",
  },
  {
    id: "3",
    title: "Deep Learning Approaches for Natural Language Processing",
    status: "duplicate",
    similarityScore: 94,
    date: "2024-03-13T09:15:00Z",
  },
  {
    id: "4",
    title: "Internet of Things Security Challenges and Solutions",
    status: "unique",
    similarityScore: 45,
    date: "2024-03-12T16:45:00Z",
  },
  {
    id: "5",
    title: "Quantum Computing Applications in Cryptography",
    status: "similar",
    similarityScore: 72,
    date: "2024-03-11T11:00:00Z",
  },
  {
    id: "6",
    title: "Autonomous Vehicle Navigation Using Computer Vision",
    status: "unique",
    similarityScore: 28,
    date: "2024-03-10T08:30:00Z",
  },
  {
    id: "7",
    title: "Sentiment Analysis of Social Media Data Using BERT",
    status: "duplicate",
    similarityScore: 91,
    date: "2024-03-09T13:20:00Z",
  },
  {
    id: "8",
    title: "Renewable Energy Optimization Using Genetic Algorithms",
    status: "unique",
    similarityScore: 38,
    date: "2024-03-08T15:10:00Z",
  },
]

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

export function HistoryList() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState<TitleStatus[]>([])
  const [history, setHistory] = useState(mockHistory)

  const filteredHistory = useMemo(() => {
    return history.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesFilter = filters.length === 0 || filters.includes(item.status)
      return matchesSearch && matchesFilter
    })
  }, [history, searchQuery, filters])

  const toggleFilter = (status: TitleStatus) => {
    setFilters((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    )
  }

  const handleDelete = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id))
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(date)
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search titles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Filter
                {filters.length > 0 && (
                  <Badge variant="secondary" className="ml-1 h-5 px-1.5">
                    {filters.length}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {(Object.keys(statusConfig) as TitleStatus[]).map((status) => (
                <DropdownMenuCheckboxItem
                  key={status}
                  checked={filters.includes(status)}
                  onCheckedChange={() => toggleFilter(status)}
                >
                  <span className="flex items-center gap-2">
                    {statusConfig[status].label}
                  </span>
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {filters.length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => setFilters([])}>
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-sm text-muted-foreground">
        Showing {filteredHistory.length} of {history.length} analyses
      </p>

      {/* History Items */}
      {filteredHistory.length === 0 ? (
        <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
          <CardContent className="flex min-h-[200px] flex-col items-center justify-center py-8">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium">No Results Found</h3>
            <p className="mt-1 text-center text-sm text-muted-foreground">
              {searchQuery || filters.length > 0
                ? "Try adjusting your search or filters"
                : "Your analysis history will appear here"}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredHistory.map((item) => {
            const StatusIcon = statusConfig[item.status].icon
            return (
              <Card
                key={item.id}
                className="border-border/40 bg-card/50 backdrop-blur-sm transition-colors hover:bg-card"
              >
                <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0 flex-1 space-y-2">
                    <p className="font-medium leading-tight">{item.title}</p>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <Badge
                        variant="outline"
                        className={cn("gap-1 text-xs", statusConfig[item.status].className)}
                      >
                        <StatusIcon className="h-3 w-3" />
                        {statusConfig[item.status].label}
                      </Badge>
                      <span className="flex items-center gap-1">
                        <Percent className="h-3 w-3" />
                        {item.similarityScore}% similarity
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(item.date)}
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive"
                    onClick={() => handleDelete(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Delete</span>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
