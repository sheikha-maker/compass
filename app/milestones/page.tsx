import { PageLayout } from "@/components/compass/page-layout"
import { McatDeepDive, Timeline, Faq } from "@/components/compass/milestone-sections"
import { DoPath } from "@/components/compass/do-path"
import { getFaqs } from "@/lib/notion"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "The Big Milestones",
  description:
    "An MCAT deep dive, the medical school application timeline, the DO path, and honest answers to the questions pre-meds ask most — gap years, GPA, research timing, and more.",
  path: "/milestones",
})

export const revalidate = 3600

const navItems = [
  { id: "mcat",     label: "MCAT Deep Dive"             },
  { id: "timeline", label: "Application Timeline"       },
  { id: "do-path",  label: "The DO Path"                },
  { id: "faq",      label: "Pre-Med FAQ"                },
]

export default async function MilestonesPage() {
  const faqs = await getFaqs()

  return (
    <PageLayout
      title="The Big Milestones"
      eyebrow="The Big Milestones"
      description="Everything about the MCAT, your application timeline, and honest answers to the questions pre-meds ask most."
      navItems={navItems}
    >
      <McatDeepDive />
      <Timeline />
      <DoPath />
      <Faq faqs={faqs} />
    </PageLayout>
  )
}
