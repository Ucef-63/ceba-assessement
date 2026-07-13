"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import {
  ArrowUpDownIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  CopyIcon,
  EditIcon,
  EyeOffIcon,
  EyeIcon,
  MoreHorizontalIcon,
  Trash2Icon,
  FilePlusIcon,
  SearchIcon,
} from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Assessment,
  AssessmentStatus,
  Difficulty,
  PROGRAMS,
  DIFFICULTIES,
  assessments as initialData,
} from "@/lib/data/assessments"

type SortField = "title" | "program" | "questions" | "createdAt" | "status"
type SortDir = "asc" | "desc"

const statusConfig: Record<AssessmentStatus, { label: string; className: string }> = {
  Published: { label: "Published", className: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400" },
  Draft: { label: "Draft", className: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400" },
  Archived: { label: "Archived", className: "bg-muted text-muted-foreground" },
}

const difficultyConfig: Record<Difficulty, string> = {
  Beginner: "text-emerald-600 dark:text-emerald-400",
  Intermediate: "text-amber-600 dark:text-amber-400",
  Advanced: "text-red-600 dark:text-red-400",
}

function SortIcon({ field, sortField, sortDir }: { field: SortField; sortField: SortField; sortDir: SortDir }) {
  if (sortField !== field) return <ArrowUpDownIcon className="size-3.5 text-muted-foreground/50" />
  return sortDir === "asc"
    ? <ArrowUpIcon className="size-3.5 text-primary" />
    : <ArrowDownIcon className="size-3.5 text-primary" />
}

export function AssessmentTable() {
  const [data, setData] = useState<Assessment[]>(initialData)
  const [search, setSearch] = useState("")
  const [program, setProgram] = useState("All Programs")
  const [difficulty, setDifficulty] = useState<Difficulty | "All">("All")
  const [status, setStatus] = useState<AssessmentStatus | "All">("All")
  const [sortField, setSortField] = useState<SortField>("createdAt")
  const [sortDir, setSortDir] = useState<SortDir>("desc")
  const [deleteTarget, setDeleteTarget] = useState<Assessment | null>(null)

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"))
    } else {
      setSortField(field)
      setSortDir("asc")
    }
  }

  function handleToggleStatus(id: string) {
    setData((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, status: a.status === "Published" ? "Draft" : "Published" }
          : a
      )
    )
  }

  function handleDuplicate(item: Assessment) {
    const copy: Assessment = {
      ...item,
      id: `${item.id}-copy-${Date.now()}`,
      title: `${item.title} (Copy)`,
      status: "Draft",
      createdAt: new Date().toISOString().slice(0, 10),
    }
    setData((prev) => [copy, ...prev])
  }

  function handleDelete(id: string) {
    setData((prev) => prev.filter((a) => a.id !== id))
    setDeleteTarget(null)
  }

  const filtered = useMemo(() => {
    let result = [...data]

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.program.toLowerCase().includes(q) ||
          a.module.toLowerCase().includes(q)
      )
    }
    if (program !== "All Programs") result = result.filter((a) => a.program === program)
    if (difficulty !== "All") result = result.filter((a) => a.difficulty === difficulty)
    if (status !== "All") result = result.filter((a) => a.status === status)

    result.sort((a, b) => {
      let av: string | number = a[sortField]
      let bv: string | number = b[sortField]
      if (typeof av === "string") av = av.toLowerCase()
      if (typeof bv === "string") bv = bv.toLowerCase()
      if (av < bv) return sortDir === "asc" ? -1 : 1
      if (av > bv) return sortDir === "asc" ? 1 : -1
      return 0
    })

    return result
  }, [data, search, program, difficulty, status, sortField, sortDir])

  return (
    <TooltipProvider>
      <div className="flex flex-col gap-4">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-sm">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <Input
              placeholder="Search assessments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Select value={program} onValueChange={setProgram}>
              <SelectTrigger className="h-9 w-44 text-xs">
                <SelectValue placeholder="Training Program" />
              </SelectTrigger>
              <SelectContent>
                {PROGRAMS.map((p) => (
                  <SelectItem key={p} value={p} className="text-xs">{p}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={difficulty} onValueChange={(v) => setDifficulty(v as Difficulty | "All")}>
              <SelectTrigger className="h-9 w-36 text-xs">
                <SelectValue placeholder="Difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All" className="text-xs">All Levels</SelectItem>
                {DIFFICULTIES.map((d) => (
                  <SelectItem key={d} value={d} className="text-xs">{d}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={status} onValueChange={(v) => setStatus(v as AssessmentStatus | "All")}>
              <SelectTrigger className="h-9 w-32 text-xs">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All" className="text-xs">All Status</SelectItem>
                <SelectItem value="Published" className="text-xs">Published</SelectItem>
                <SelectItem value="Draft" className="text-xs">Draft</SelectItem>
                <SelectItem value="Archived" className="text-xs">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Table */}
        <div className="rounded-lg border border-border/60 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead className="w-[280px]">
                  <button
                    onClick={() => handleSort("title")}
                    className="flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    Title
                    <SortIcon field="title" sortField={sortField} sortDir={sortDir} />
                  </button>
                </TableHead>
                <TableHead>
                  <button
                    onClick={() => handleSort("program")}
                    className="flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    Program / Module
                    <SortIcon field="program" sortField={sortField} sortDir={sortDir} />
                  </button>
                </TableHead>
                <TableHead className="w-24 text-center">
                  <button
                    onClick={() => handleSort("questions")}
                    className="flex items-center justify-center gap-1.5 w-full text-xs font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    Questions
                    <SortIcon field="questions" sortField={sortField} sortDir={sortDir} />
                  </button>
                </TableHead>
                <TableHead className="w-28">Difficulty</TableHead>
                <TableHead className="w-28">
                  <button
                    onClick={() => handleSort("createdAt")}
                    className="flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    Created
                    <SortIcon field="createdAt" sortField={sortField} sortDir={sortDir} />
                  </button>
                </TableHead>
                <TableHead className="w-24">
                  <button
                    onClick={() => handleSort("status")}
                    className="flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    Status
                    <SortIcon field="status" sortField={sortField} sortDir={sortDir} />
                  </button>
                </TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="flex items-center justify-center size-12 rounded-full bg-muted">
                        <SearchIcon className="size-5 text-muted-foreground" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <p className="text-sm font-medium text-foreground">No assessments found</p>
                        <p className="text-xs text-muted-foreground">
                          Try adjusting your search or filters, or{" "}
                          <Link href="/dashboard/assessments/new" className="text-primary hover:underline">
                            create a new assessment
                          </Link>.
                        </p>
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((item) => {
                  const sc = statusConfig[item.status]
                  return (
                    <TableRow key={item.id} className="group">
                      <TableCell>
                        <div className="flex flex-col gap-0.5">
                          <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
                            {item.title}
                          </span>
                          <span className="text-[11px] text-muted-foreground">
                            {item.duration} min
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-0.5">
                          <span className="text-xs font-medium text-foreground line-clamp-1">
                            {item.program}
                          </span>
                          <span className="text-[11px] text-muted-foreground">{item.module}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="text-sm font-semibold text-foreground">{item.questions}</span>
                      </TableCell>
                      <TableCell>
                        <span className={`text-xs font-medium ${difficultyConfig[item.difficulty]}`}>
                          {item.difficulty}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="text-xs text-muted-foreground">
                          {new Date(item.createdAt).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={`text-[10px] px-1.5 py-0 ${sc.className}`}>
                          {sc.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon-sm"
                                  className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-foreground"
                                  aria-label="Row actions"
                                >
                                  <MoreHorizontalIcon />
                                </Button>
                              </DropdownMenuTrigger>
                            </TooltipTrigger>
                            <TooltipContent side="left">Actions</TooltipContent>
                          </Tooltip>
                          <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuItem asChild>
                              <Link href={`/dashboard/assessments/${item.id}/edit`}>
                                <EditIcon />
                                Edit
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => handleDuplicate(item)}>
                              <CopyIcon />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onSelect={() => handleToggleStatus(item.id)}>
                              {item.status === "Published" ? (
                                <>
                                  <EyeOffIcon />
                                  Unpublish
                                </>
                              ) : (
                                <>
                                  <EyeIcon />
                                  Publish
                                </>
                              )}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive focus:text-destructive"
                              onSelect={() => setDeleteTarget(item)}
                            >
                              <Trash2Icon />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </div>

        {/* Footer count */}
        {filtered.length > 0 && (
          <p className="text-xs text-muted-foreground">
            Showing {filtered.length} of {data.length} assessments
          </p>
        )}
      </div>

      {/* Delete confirmation */}
      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Assessment</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete{" "}
              <span className="font-semibold text-foreground">{deleteTarget?.title}</span>? This
              action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => deleteTarget && handleDelete(deleteTarget.id)}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </TooltipProvider>
  )
}
