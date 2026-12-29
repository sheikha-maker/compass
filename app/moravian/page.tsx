import { PageLayout } from "@/components/compass/page-layout"
import { groups } from "@/lib/moravian-content"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Moravian Guide",
  description: "Committee letters, local opportunities, the DO path, setbacks and costs for Moravian pre-meds.",
  path: "/moravian",
})

export default function MoravianPage() {
  return (
    <PageLayout
      title="Moravian Guide"
      eyebrow="Moravian"
      description="Local opportunities and application help. Start something small early: you do not need to wait until junior year."
      navItems={groups.map(({ id, title }) => ({ id, label: title }))}
    >
      {groups.map((g) => (
        <section key={g.id} id={g.id} className="mx-auto max-w-4xl scroll-mt-24 px-5 py-8 md:px-8">
          <h2 className="text-2xl font-semibold text-foreground">{g.title}</h2>
          {g.note && <p className="mt-2 text-sm text-muted-foreground">{g.note}</p>}
          <div className="mt-4 grid gap-3">
            {g.cards.map((card) => (
              <div key={card.name} className="rounded-xl border border-border bg-card p-4">
                <h3 className="font-semibold text-foreground">{card.name}</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {card.details.map((d) => <li key={d}>{d}</li>)}
                </ul>
                {card.link && (
                  <a href={card.link} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-medium text-primary hover:underline">
                    Learn more →
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </PageLayout>
  )
}