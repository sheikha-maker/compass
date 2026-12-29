"use client"

import { useState } from "react"
import { CheckCircle2, ExternalLink, Plus, Trash2 } from "lucide-react"
import { useToolData } from "@/hooks/use-tool-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const STORAGE_KEY = "pmc_letter_tracker_v1"

const HPAC_URL =
  "https://www.moravian.edu/health-professions/health-professions-advisory-committee-and-letters-evaluation"

const TYPE_OPTIONS = [
  { value: "individual", label: "Individual letter" },
  { value: "committee", label: "Committee letter (HPAC)" },
] as const

const STATUS_OPTIONS = [
  { value: "to-ask", label: "To ask" },
  { value: "requested", label: "Requested" },
  { value: "in-progress", label: "In progress" },
  { value: "submitted", label: "Submitted" },
] as const

type LetterType = (typeof TYPE_OPTIONS)[number]["value"]
type LetterStatus = (typeof STATUS_OPTIONS)[number]["value"]

interface LetterRequest {
  id: string
  writer: string
  role: string
  type: LetterType
  status: LetterStatus
  deadline: string
  note: string
}

const emptyForm = {
  writer: "",
  role: "",
  type: "individual" as LetterType,
  status: "to-ask" as LetterStatus,
  deadline: "",
  note: "",
}

function uid() {
  return Math.random().toString(36).slice(2, 10)
}

function formatDate(value: string) {
  const [year, month, day] = value.split("-").map(Number)
  if (!year || !month || !day) return value
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

const hpacPoints = [
  "The Health Professions Advisory Committee interviews students and alumni and writes an institutional letter of evaluation.",
  "The process runs in the spring before you apply. An information session is mandatory.",
  "Ask early for this year's dates, requirements and deadlines.",
]

export function LettersTracker() {
  const [letters, setLetters] = useToolData<LetterRequest[]>(STORAGE_KEY, [])
  const [form, setForm] = useState(emptyForm)

  const addLetter = () => {
    if (!form.writer.trim()) return
    setLetters([
      ...letters,
      {
        id: uid(),
        writer: form.writer.trim(),
        role: form.role.trim(),
        type: form.type,
        status: form.status,
        deadline: form.deadline,
        note: form.note.trim(),
      },
    ])
    setForm(emptyForm)
  }

  const removeLetter = (id: string) => setLetters(letters.filter((letter) => letter.id !== id))

  const updateStatus = (id: string, status: LetterStatus) =>
    setLetters(letters.map((letter) => (letter.id === id ? { ...letter, status } : letter)))

  const requested = letters.filter((letter) => letter.status !== "to-ask").length
  const submitted = letters.filter((letter) => letter.status === "submitted").length
  const toAsk = letters.filter((letter) => letter.status === "to-ask").length

  return (
    <section id="letters-hpac" className="scroll-mt-20 border-t border-border py-14 md:py-20">
      <div className="mx-auto w-full max-w-4xl px-5 md:px-8">
        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">Your Tools</p>
          <h2 className="text-balance font-serif text-3xl font-semibold text-foreground md:text-4xl">
            Letters of Recommendation
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Track who you&apos;re asking for letters, where each request stands, and how Moravian&apos;s Health
            Professions Advisory Committee (HPAC) letter fits into your application.
          </p>
        </header>

        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">Moravian process</p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-foreground">Committee Letter (HPAC)</h3>
            </div>
            <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
              Spring before you apply
            </span>
          </div>
          <ul className="mt-5 space-y-3">
            {hpacPoints.map((point) => (
              <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-primary/15 pt-4">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Health Professions Advisor:</span> Dr. Cecilia Fox,{" "}
              <a href="mailto:foxc@moravian.edu" className="text-primary hover:underline">
                foxc@moravian.edu
              </a>
              ,{" "}
              <a href="tel:6108611426" className="text-primary hover:underline">
                610-861-1426
              </a>
            </p>
            <a
              href={HPAC_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              Moravian HPAC page
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {[
            { label: "Letters tracked", value: letters.length },
            { label: "Requested", value: requested },
            { label: "Submitted", value: submitted },
            { label: "Still to ask", value: toAsk },
          ].map((stat) => (
            <div key={stat.label} className="min-w-[120px] flex-1 rounded-xl border border-border bg-card px-4 py-3">
              <p className="mb-1 text-xs text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-semibold leading-none text-foreground">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          {letters.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-6 text-center">
              <p className="font-medium text-foreground">No letter requests tracked yet</p>
              <p className="mx-auto mt-1 max-w-lg text-sm leading-relaxed text-muted-foreground">
                Add the people you plan to ask, such as professors, mentors, supervisors, and your HPAC committee
                letter, then update each request as it moves forward.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {letters.map((letter) => (
                <li key={letter.id} className="rounded-xl border border-border bg-card p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-medium text-foreground">{letter.writer}</p>
                      {letter.role && <p className="text-sm text-muted-foreground">{letter.role}</p>}
                      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span className="rounded-full bg-secondary/60 px-2.5 py-0.5 font-medium">
                          {TYPE_OPTIONS.find((option) => option.value === letter.type)?.label}
                        </span>
                        {letter.deadline && <span>Due {formatDate(letter.deadline)}</span>}
                      </div>
                      {letter.note && (
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{letter.note}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Select
                        value={letter.status}
                        onValueChange={(value) => updateStatus(letter.id, value as LetterStatus)}
                      >
                        <SelectTrigger className="h-8 w-36 text-xs" aria-label={`Status for ${letter.writer}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {STATUS_OPTIONS.map((option) => (
                            <SelectItem key={option.value} value={option.value} className="text-xs">
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        onClick={() => removeLetter(letter.id)}
                        aria-label={`Remove ${letter.writer}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-8 rounded-xl border border-border bg-card p-5">
          <p className="mb-5 text-sm font-semibold text-foreground">Add a letter request</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="letter-writer">Writer</Label>
              <Input
                id="letter-writer"
                className="mt-1.5"
                placeholder="e.g. Dr. Cecilia Fox"
                value={form.writer}
                onChange={(event) => setForm((current) => ({ ...current, writer: event.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="letter-role">Relationship or role</Label>
              <Input
                id="letter-role"
                className="mt-1.5"
                placeholder="e.g. Thesis mentor, Orgo professor"
                value={form.role}
                onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="letter-type">Letter type</Label>
              <Select
                value={form.type}
                onValueChange={(value) => setForm((current) => ({ ...current, type: value as LetterType }))}
              >
                <SelectTrigger id="letter-type" className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TYPE_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="letter-status">Status</Label>
              <Select
                value={form.status}
                onValueChange={(value) => setForm((current) => ({ ...current, status: value as LetterStatus }))}
              >
                <SelectTrigger id="letter-status" className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUS_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="letter-deadline">Deadline</Label>
              <Input
                id="letter-deadline"
                type="date"
                className="mt-1.5"
                value={form.deadline}
                onChange={(event) => setForm((current) => ({ ...current, deadline: event.target.value }))}
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="letter-note">Note</Label>
              <Textarea
                id="letter-note"
                rows={2}
                className="mt-1.5"
                placeholder="Anything you need to remember, such as materials to share or a follow-up date."
                value={form.note}
                onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))}
              />
            </div>
          </div>
          <Button type="button" onClick={addLetter} className="mt-5 w-full sm:w-auto">
            <Plus className="h-4 w-4" aria-hidden />
            Add to tracker
          </Button>
        </div>
      </div>
    </section>
  )
}
