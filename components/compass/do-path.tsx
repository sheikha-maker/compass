import { Stethoscope, FileText, Search } from "lucide-react"
import { Section } from "./section"

const doCards = [
  {
    icon: Stethoscope,
    title: "DO vs. MD",
    points: [
      "Both are fully licensed physicians in any specialty, and both train in the same accredited residency system.",
      "DO programs add osteopathic manipulative treatment and apply through AACOMAS.",
      "DO students take COMLEX-USA for licensure; some also take USMLE.",
    ],
  },
  {
    icon: FileText,
    title: "DO physician letter",
    points: [
      "Some schools require it and others recommend it. Check every school on your list.",
      "Shadow a DO early enough that they know you before you ask.",
    ],
  },
  {
    icon: Search,
    title: "Finding a DO to shadow",
    points: [
      "Ask your advisor and alumni, and filter local health network physician directories for DO.",
    ],
  },
]

export function DoPath() {
  return (
    <Section
      id="do-path"
      eyebrow="The Big Milestones"
      title="The DO Path"
      intro="Osteopathic medicine is a full path to practicing medicine, with its own application system and a few extra steps. Here is what to know before you apply."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {doCards.map((card) => {
          const Icon = card.icon
          return (
            <div key={card.title} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">{card.title}</h3>
              <ul className="mt-3 space-y-2.5">
                {card.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
