"use client"

import { GripVerticalIcon, Trash2Icon, CheckCircle2Icon } from "lucide-react"
import { DraggableProvidedDragHandleProps } from "@hello-pangea/dnd"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { QuestionValues, COMPETENCIES } from "@/lib/schemas/assessment-builder"

const OPTION_LABELS = ["A", "B", "C", "D"]

interface Props {
  question: QuestionValues
  index: number
  dragHandleProps?: DraggableProvidedDragHandleProps | null
  onChange: (updated: QuestionValues) => void
  onDelete: () => void
}

export function QuestionCard({ question, index, dragHandleProps, onChange, onDelete }: Props) {
  function updateField<K extends keyof QuestionValues>(key: K, value: QuestionValues[K]) {
    onChange({ ...question, [key]: value })
  }

  function updateOption(optionId: string, text: string) {
    onChange({
      ...question,
      options: question.options.map((o) => (o.id === optionId ? { ...o, text } : o)),
    })
  }

  return (
    <div className="rounded-lg border border-border/60 bg-card overflow-hidden">
      {/* Card header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-muted/30 border-b border-border/60">
        <div
          {...(dragHandleProps ?? {})}
          className="cursor-grab text-muted-foreground hover:text-foreground transition-colors shrink-0"
          aria-label="Drag to reorder"
        >
          <GripVerticalIcon className="size-4" />
        </div>
        <Badge variant="secondary" className="shrink-0 font-mono text-[11px]">
          Q{index + 1}
        </Badge>
        <p className="flex-1 text-xs text-muted-foreground truncate">
          {question.statement.trim() || "Untitled question"}
        </p>
        <Button
          variant="ghost"
          size="icon-sm"
          className="shrink-0 text-muted-foreground hover:text-destructive"
          onClick={onDelete}
          aria-label="Delete question"
          type="button"
        >
          <Trash2Icon />
        </Button>
      </div>

      <div className="p-4 flex flex-col gap-5">
        {/* Question statement */}
        <div className="flex flex-col gap-1.5">
          <Label className="text-xs font-medium">Question Statement</Label>
          <Textarea
            placeholder="Enter the question text here..."
            value={question.statement}
            onChange={(e) => updateField("statement", e.target.value)}
            rows={2}
            className="resize-none"
          />
        </div>

        {/* Answer options */}
        <div className="flex flex-col gap-2">
          <Label className="text-xs font-medium">Answer Options</Label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {question.options.map((opt, i) => {
              const isCorrect = question.correctOptionId === opt.id
              return (
                <div
                  key={opt.id}
                  className={cn(
                    "flex items-center gap-2 rounded-md border px-3 py-2 transition-colors cursor-pointer group",
                    isCorrect
                      ? "border-primary/60 bg-primary/5"
                      : "border-border/60 hover:border-border"
                  )}
                  onClick={() => updateField("correctOptionId", opt.id)}
                >
                  <span
                    className={cn(
                      "flex items-center justify-center size-5 rounded-full border text-[10px] font-bold shrink-0 transition-colors",
                      isCorrect
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-muted-foreground/40 text-muted-foreground group-hover:border-muted-foreground"
                    )}
                  >
                    {isCorrect ? <CheckCircle2Icon className="size-3" /> : OPTION_LABELS[i]}
                  </span>
                  <Input
                    value={opt.text}
                    onChange={(e) => {
                      e.stopPropagation()
                      updateOption(opt.id, e.target.value)
                    }}
                    onClick={(e) => e.stopPropagation()}
                    placeholder={`Option ${OPTION_LABELS[i]}`}
                    className="h-7 border-0 bg-transparent p-0 text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>
              )
            })}
          </div>
          {!question.correctOptionId && (
            <p className="text-[11px] text-muted-foreground">Click an option to mark it as the correct answer.</p>
          )}
        </div>

        {/* Meta row: competency, time limit, points */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium">Competency</Label>
            <Select
              value={question.competency}
              onValueChange={(v) => updateField("competency", v)}
            >
              <SelectTrigger className="h-8 text-xs">
                <SelectValue placeholder="Select competency" />
              </SelectTrigger>
              <SelectContent>
                {COMPETENCIES.map((c) => (
                  <SelectItem key={c} value={c} className="text-xs">{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium">Time Limit (sec)</Label>
            <div className="relative">
              <Input
                type="number"
                min={10}
                max={600}
                value={question.timeLimit}
                onChange={(e) => updateField("timeLimit", Number(e.target.value))}
                className="h-8 text-xs pr-8"
              />
              <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground pointer-events-none">s</span>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium">Points</Label>
            <Input
              type="number"
              min={1}
              max={10}
              value={question.points}
              onChange={(e) => updateField("points", Number(e.target.value))}
              className="h-8 text-xs"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
