"use client"

import { useState } from "react"
import {
  FlaskConical, Stethoscope, Eye, Users, HandHeart,
  ExternalLink, Clock, ChevronDown,
} from "lucide-react"
import { Section } from "./section"
import type { NotionOpportunity, OpportunityCategory } from "@/lib/notion"
import { cn } from "@/lib/utils"
import { EmptyState } from "./site-utilities"
import {
  localOpportunityGroups,
  compiledNote,
  type LocalOpportunityCard,
  type LocalOpportunityGroup,
} from "@/lib/moravian-opportunities"

const CATEGORY_META: Record<OpportunityCategory, { icon: typeof FlaskConical; color: string }> = {
  Research:   { icon: FlaskConical, color: "bg-violet-500/15 text-violet-700 dark:text-violet-300" },
  Clinical:   { icon: Stethoscope,  color: "bg-blue-500/15 text-blue-700 dark:text-blue-300" },
  Shadowing:  { icon: Eye,          color: "bg-teal-500/15 text-teal-700 dark:text-teal-300" },
  Leadership: { icon: Users,        color: "bg-amber-500/15 text-amber-700 dark:text-amber-300" },
  Service:    { icon: HandHeart,    color: "bg-rose-500/15 text-rose-700 dark:text-rose-300" },
}

const CATEGORY_ORDER: OpportunityCategory[] = ["Research", "Clinical", "Shadowing", "Leadership", "Service"]

function OpportunityCard({ opp }: { opp: NotionOpportunity }) {
  const [open, setOpen] = useState(false)
  const meta = CATEGORY_META[opp.category]
  const Icon = meta.icon

  return (
    <div className="rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-sm">
      <div className="flex items-start gap-3">
        <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", meta.color)}>
          <Icon className="h-4 w-4" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-foreground">{opp.name}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{opp.description}</p>

          <button
            onClick={() => setOpen(o => !o)}
            className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
          >
            {open ? "Hide details" : "How to apply"}
            <ChevronDown className={cn("h-3 w-3 transition-transform", open && "rotate-180")} aria-hidden />
          </button>

          {open && (
            <div className="mt-3 space-y-2.5 rounded-lg border border-border bg-muted/30 p-3.5 text-sm">
              {opp.howToApply && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">How to apply</p>
                  <p className="mt-0.5 leading-relaxed text-foreground">{opp.howToApply}</p>
                </div>
              )}
              {opp.timeline && (
                <div className="flex items-start gap-1.5">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
                  <p className="text-foreground">{opp.timeline}</p>
                </div>
              )}
              {opp.contact && (
                <div className="flex items-start gap-1.5">
                  <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
                  <p className="text-foreground">{opp.contact}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function LocalGuideCard({
  card,
  category,
}: {
  card: LocalOpportunityCard
  category: LocalOpportunityGroup["category"]
}) {
  const meta = CATEGORY_META[category]
  const Icon = meta.icon

  return (
    <div className="rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-sm">
      <div className="flex items-start gap-3">
        <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", meta.color)}>
          <Icon className="h-4 w-4" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-medium text-foreground">{card.name}</p>
            <span className="rounded-full border border-border bg-muted/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              Local guide
            </span>
          </div>
          <ul className="mt-2 space-y-1.5">
            {card.details.map((detail) => (
              <li key={detail} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
          {card.link && (
            <a
              href={card.link}
              target="_blank"
              rel="noreferrer"
              className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              Learn more
              <ExternalLink className="h-3 w-3" aria-hidden />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export function OpportunitiesBoard({
  opportunities,
  updatedAt,
  recentlyUpdated,
}: {
  opportunities: NotionOpportunity[]
  updatedAt?: string
  recentlyUpdated?: boolean
}) {
  const [activeCategory, setActiveCategory] = useState<OpportunityCategory | "all">("all")

  const present = CATEGORY_ORDER.filter(
    (category) =>
      opportunities.some((opp) => opp.category === category) ||
      localOpportunityGroups.some((group) => group.category === category),
  )

  const visibleCategories = activeCategory === "all"
    ? present
    : present.filter((category) => category === activeCategory)

  return (
    <Section
      id="moravian-opportunities"
      eyebrow="Building Your Path"
      title="Moravian Opportunities"
      updatedAt={updatedAt}
      recentlyUpdated={recentlyUpdated}
      intro="Research, clinical, shadowing, leadership, and service opportunities specific to Moravian and the Lehigh Valley. This is local knowledge you won't find on a national pre-med site."
    >
      <div className="mb-6 rounded-xl border border-primary/20 bg-primary/5 p-5">
        <div className="flex items-start gap-3">
          <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
          <div>
            <p className="font-semibold text-foreground">A local clinical starting point</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Ask about Moravian&apos;s St. Luke&apos;s Premed and PA Observer Program through HLTR 285. The course is designed around structured hospital observation, a reflection journal sequence, and 100+ hours of clinical exposure. Confirm current enrollment, placement, and hour requirements with the department before planning around it.
            </p>
          </div>
        </div>
      </div>

      {present.length === 0 ? (
        <EmptyState title="Nothing here yet" description="There are no opportunities in this category right now. Try another category or check back after the next update." />
      ) : (
        <>
          {/* Category filter pills */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory("all")}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                  activeCategory === "all"
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40"
                )}
              >
                All
              </button>
              {present.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                    activeCategory === cat
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">Scroll inside the board to browse</p>
          </div>

          <div
            role="region"
            aria-label="Moravian opportunities board"
            tabIndex={0}
            className="max-h-[34rem] overflow-y-auto rounded-2xl border border-border bg-muted/20 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 sm:p-4"
          >
            <div className="space-y-8">
              {visibleCategories.map((category) => {
                const meta = CATEGORY_META[category]
                const Icon = meta.icon
                const notionOpps = opportunities.filter((opp) => opp.category === category)
                const localGroups = localOpportunityGroups.filter((group) => group.category === category)
                const localCards = localGroups.flatMap((group) => group.cards)
                const total = notionOpps.length + localCards.length

                return (
                  <section key={category} aria-label={category}>
                    <div className="mb-3 flex items-center gap-2">
                      <span className={cn("flex h-7 w-7 items-center justify-center rounded-md", meta.color)}>
                        <Icon className="h-3.5 w-3.5" aria-hidden />
                      </span>
                      <h3 className="font-serif text-lg font-semibold text-foreground">{category}</h3>
                      <span className="text-xs text-muted-foreground">{total} options</span>
                    </div>

                    {localGroups.map((group) =>
                      group.note ? (
                        <p key={`${group.id}-note`} className="mb-3 text-xs text-muted-foreground">
                          {group.note}
                        </p>
                      ) : null,
                    )}

                    <div className="grid gap-3 sm:grid-cols-2">
                      {notionOpps.map((opp) => (
                        <OpportunityCard key={opp.name} opp={opp} />
                      ))}
                      {localGroups.flatMap((group) =>
                        group.cards.map((card) => (
                          <LocalGuideCard
                            key={`${group.id}-${card.name}`}
                            card={card}
                            category={group.category}
                          />
                        )),
                      )}
                    </div>
                  </section>
                )
              })}
            </div>
          </div>

          <p className="mt-3 text-xs text-muted-foreground">{compiledNote}</p>
        </>
      )}

      <p className="mt-5 text-xs text-muted-foreground">
        Know of an opportunity that should be here? Reach out through the Resources page and it can be added.
      </p>
    </Section>
  )
}
