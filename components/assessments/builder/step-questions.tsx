"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { PlusCircleIcon, AlertCircleIcon, SaveIcon, SendIcon, ArrowLeftIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { QuestionCard } from "./question-card"
import { QuestionValues, makeEmptyQuestion, MetadataValues } from "@/lib/schemas/assessment-builder"

// Dynamically import DnD (client-only) to avoid SSR issues
const DragDropContext = dynamic(
  () => import("@hello-pangea/dnd").then((m) => m.DragDropContext),
  { ssr: false }
)
const Droppable = dynamic(
  () => import("@hello-pangea/dnd").then((m) => m.Droppable),
  { ssr: false }
)
const Draggable = dynamic(
  () => import("@hello-pangea/dnd").then((m) => m.Draggable),
  { ssr: false }
)

interface Props {
  metadata: MetadataValues
  onBack: () => void
  onSaveDraft: (questions: QuestionValues[]) => void
  onPublish: (questions: QuestionValues[]) => void
}

const MIN_QUESTIONS = 5

export function StepQuestions({ metadata, onBack, onSaveDraft, onPublish }: Props) {
  const [questions, setQuestions] = useState<QuestionValues[]>([makeEmptyQuestion()])

  function handleDragEnd(result: { destination?: { index: number } | null; source: { index: number } }) {
    if (!result.destination) return
    const items = Array.from(questions)
    const [moved] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, moved)
    setQuestions(items)
  }

  function handleAdd() {
    setQuestions((prev) => [...prev, makeEmptyQuestion()])
  }

  function handleChange(index: number, updated: QuestionValues) {
    setQuestions((prev) => prev.map((q, i) => (i === index ? updated : q)))
  }

  function handleDelete(index: number) {
    setQuestions((prev) => prev.filter((_, i) => i !== index))
  }

  const totalPoints = questions.reduce((sum, q) => sum + (q.points || 0), 0)
  const completedQuestions = questions.filter(
    (q) => q.statement.trim() && q.correctOptionId && q.competency && q.options.every((o) => o.text.trim())
  ).length
  const completionPct = questions.length > 0 ? Math.round((completedQuestions / questions.length) * 100) : 0
  const canPublish = completedQuestions >= MIN_QUESTIONS && completedQuestions === questions.length

  return (
    <div className="flex flex-col gap-5">
      {/* Progress bar + stats */}
      <div className="flex flex-col gap-3 rounded-lg border border-border/60 bg-muted/30 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <div className="flex flex-col gap-0.5">
              <span className="text-lg font-bold text-foreground">{questions.length}</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wide">Questions</span>
            </div>
            <div className="h-8 w-px bg-border/60" />
            <div className="flex flex-col gap-0.5">
              <span className="text-lg font-bold text-foreground">{completedQuestions}</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wide">Complete</span>
            </div>
            <div className="h-8 w-px bg-border/60" />
            <div className="flex flex-col gap-0.5">
              <span className="text-lg font-bold text-foreground">{totalPoints}</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wide">Total Points</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Badge variant="secondary" className="text-[10px] font-medium">
              {metadata.difficulty}
            </Badge>
            <Badge variant="outline" className="text-[10px] font-medium">
              {metadata.duration} min
            </Badge>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              Completion: {completedQuestions} / {questions.length} questions filled
            </span>
            <span className="text-xs font-medium text-foreground">{completionPct}%</span>
          </div>
          <Progress value={completionPct} className="h-1.5" />
        </div>
      </div>

      {/* Incomplete warning */}
      {questions.length > 0 && !canPublish && completedQuestions > 0 && (
        <div className="flex items-center gap-2 text-xs text-amber-600 dark:text-amber-400">
          <AlertCircleIcon className="size-4 shrink-0" />
          <span>
            Complete all {questions.length} questions (min. {MIN_QUESTIONS} required) to publish.
          </span>
        </div>
      )}

      {/* Draggable question list */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="questions">
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="flex flex-col gap-3"
            >
              {questions.map((q, index) => (
                <Draggable key={q.id} draggableId={q.id} index={index}>
                  {(draggable) => (
                    <div
                      ref={draggable.innerRef}
                      {...draggable.draggableProps}
                    >
                      <QuestionCard
                        question={q}
                        index={index}
                        dragHandleProps={draggable.dragHandleProps}
                        onChange={(updated) => handleChange(index, updated)}
                        onDelete={() => handleDelete(index)}
                      />
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      {/* Add question */}
      <Button
        variant="outline"
        className="border-dashed w-full gap-2"
        onClick={handleAdd}
        type="button"
      >
        <PlusCircleIcon className="size-4" />
        Add Question
      </Button>

      {/* Action bar */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between pt-2 border-t border-border/60">
        <Button variant="ghost" onClick={onBack} type="button">
          <ArrowLeftIcon />
          Back to Details
        </Button>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => onSaveDraft(questions)}
            disabled={questions.length === 0}
            type="button"
          >
            <SaveIcon />
            Save as Draft
          </Button>
          <Button
            onClick={() => onPublish(questions)}
            disabled={!canPublish}
            type="button"
          >
            <SendIcon />
            Publish Assessment
          </Button>
        </div>
      </div>
    </div>
  )
}
