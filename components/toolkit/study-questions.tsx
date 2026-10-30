'use client'

import { useState } from 'react'
import { Check, RotateCcw, Shuffle, X } from 'lucide-react'
import { COURSES, type StudyQuestion } from '@/lib/questions'
import { cn } from '@/lib/utils'

function shuffled<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

function QuestionCard({
  question,
  index,
  selected,
  onSelect,
}: {
  question: StudyQuestion
  index: number
  selected: number | undefined
  onSelect: (option: number) => void
}) {
  const answered = selected !== undefined
  const correct = selected === question.answer

  return (
    <li className="rounded-xl border bg-card p-5 shadow-sm">
      <fieldset disabled={answered} className="flex flex-col gap-4">
        <legend className="flex gap-3 text-pretty font-medium leading-relaxed">
          <span className="font-mono text-sm text-muted-foreground">{`Q${index + 1}`}</span>
          <span>{question.prompt}</span>
        </legend>

        <div className="grid gap-2 sm:grid-cols-2">
          {question.options.map((option, i) => {
            const isAnswer = i === question.answer
            const isPicked = i === selected
            return (
              <button
                key={option}
                type="button"
                onClick={() => onSelect(i)}
                aria-pressed={isPicked}
                className={cn(
                  'flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors',
                  !answered && 'hover:border-primary hover:bg-muted',
                  answered && isAnswer && 'border-success bg-success/10',
                  answered && isPicked && !isAnswer && 'border-destructive bg-destructive/10',
                  answered && !isAnswer && !isPicked && 'opacity-60',
                )}
              >
                <span
                  className={cn(
                    'flex size-6 shrink-0 items-center justify-center rounded-md bg-muted font-mono text-xs',
                    answered && isAnswer && 'bg-success text-success-foreground',
                    answered && isPicked && !isAnswer && 'bg-destructive text-white',
                  )}
                >
                  {answered && isAnswer ? (
                    <Check aria-hidden="true" className="size-3.5" />
                  ) : answered && isPicked ? (
                    <X aria-hidden="true" className="size-3.5" />
                  ) : (
                    LETTERS[i]
                  )}
                </span>
                <span>{option}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      {answered && (
        <div
          role="status"
          className={cn(
            'mt-4 rounded-lg border-l-4 bg-muted/60 px-4 py-3 text-sm leading-relaxed',
            correct ? 'border-success' : 'border-destructive',
          )}
        >
          <p className="font-medium">{correct ? 'Correct' : `Not quite: the answer is ${LETTERS[question.answer]}`}</p>
          <p className="mt-1 text-muted-foreground">{question.explanation}</p>
        </div>
      )}
    </li>
  )
}

export function StudyQuestions() {
  const [courseId, setCourseId] = useState(COURSES[0].id)
  const course = COURSES.find((c) => c.id === courseId) ?? COURSES[0]
  const [order, setOrder] = useState<StudyQuestion[]>(course.questions)
  const [answers, setAnswers] = useState<Record<string, number>>({})

  const answeredCount = order.filter((q) => answers[q.id] !== undefined).length
  const correctCount = order.filter((q) => answers[q.id] === q.answer).length
  const total = order.length

  function selectCourse(id: string) {
    const next = COURSES.find((c) => c.id === id)
    if (!next) return
    setCourseId(id)
    setOrder(next.questions)
  }

  function reset() {
    setAnswers((prev) => {
      const next = { ...prev }
      for (const q of order) delete next[q.id]
      return next
    })
  }

  function shuffle() {
    reset()
    setOrder(shuffled(course.questions))
  }

  return (
    <div className="flex flex-col gap-6">
      <div role="group" aria-label="Course" className="flex flex-wrap gap-2">
        {COURSES.map((c) => {
          const done = c.questions.filter((q) => answers[q.id] !== undefined).length
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={c.id === courseId}
              onClick={() => selectCourse(c.id)}
              className={cn(
                'flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-colors',
                c.id === courseId ? 'border-primary bg-primary text-primary-foreground' : 'hover:bg-muted',
              )}
            >
              {c.title}
              <span className={cn('font-mono text-xs', c.id === courseId ? 'opacity-70' : 'text-muted-foreground')}>
                {`${done}/${c.questions.length}`}
              </span>
            </button>
          )
        })}
      </div>

      <section className="flex flex-col gap-4 rounded-xl border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold tracking-tight">{course.title}</h2>
          <p className="text-sm text-muted-foreground">{course.description}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="font-mono text-2xl font-semibold tabular-nums" aria-live="polite">
              {`${correctCount}/${total}`}
            </span>
            <span className="text-xs text-muted-foreground">{`${answeredCount} answered`}</span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={shuffle}
              className="flex size-9 items-center justify-center rounded-lg border hover:bg-muted"
              aria-label="Shuffle questions"
              title="Shuffle questions"
            >
              <Shuffle aria-hidden="true" className="size-4" />
            </button>
            <button
              type="button"
              onClick={reset}
              className="flex size-9 items-center justify-center rounded-lg border hover:bg-muted"
              aria-label="Reset answers"
              title="Reset answers"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>
      </section>

      <div className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
        <div className="h-full bg-accent transition-all" style={{ width: `${(answeredCount / total) * 100}%` }} />
      </div>

      <ol className="flex flex-col gap-4">
        {order.map((q, i) => (
          <QuestionCard
            key={q.id}
            question={q}
            index={i}
            selected={answers[q.id]}
            onSelect={(option) => setAnswers((prev) => ({ ...prev, [q.id]: option }))}
          />
        ))}
      </ol>

      {answeredCount === total && (
        <p role="status" className="rounded-xl border bg-card p-5 text-center text-sm">
          {`You scored ${correctCount} of ${total} (${Math.round((correctCount / total) * 100)}%). `}
          {correctCount === total ? 'Nice work.' : 'Review the explanations above, then shuffle and try again.'}
        </p>
      )}
    </div>
  )
}
