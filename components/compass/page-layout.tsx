"use client"

import { useEffect, useState } from "react"
import { Compass, Menu, X, ArrowLeft, ClipboardList, FileText, HeartPulse, Library, Activity } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { ThemePicker } from "@/components/compass/theme-picker"
import { ContinuePrompt, GlobalCommandMenu } from "@/components/compass/site-utilities"

const AuthButton = dynamic(
  () => import("@/components/compass/auth-button").then((mod) => mod.AuthButton),
  { ssr: false, loading: () => <div className="h-9 w-full animate-pulse rounded-md bg-sidebar-accent/30" /> },
)

const TOOL_LINKS = [
  { href: "/tools/plan-check",       label: "Plan & Check",      icon: ClipboardList },
  { href: "/tools/application-prep", label: "Application Prep",  icon: FileText      },
  { href: "/tools/wellness",         label: "Wellness",           icon: HeartPulse    },
  { href: "/tools/hours",            label: "Hours Tracker",       icon: ClipboardList },
  { href: "/burnout-check",          label: "Burnout Check",       icon: Activity      },
  { href: "/tools/resources",        label: "Resources",         icon: Library       },
]

export type PageNavItem = {
  id: string
  label: string
  progress?: { done: number; total: number }
}

type Props = {
  title: string
  eyebrow: string
  description?: string
  backHref?: string
  navItems: PageNavItem[]
  children: React.ReactNode
}

export function PageLayout({ title, eyebrow, description, backHref = "/", navItems, children }: Props) {
  const [active, setActive] = useState(navItems[0]?.id ?? "")
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const otherToolLinks = TOOL_LINKS.filter((link) => link.href !== pathname)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 },
    )
    navItems.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [navItems])

  function handleClick(id: string) {
    setOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed right-5 top-4 z-50 hidden items-center gap-2 rounded-full border border-border bg-background/95 p-1.5 shadow-sm backdrop-blur lg:flex">
        <GlobalCommandMenu />
        <ThemePicker compact />
        <AuthButton compact />
      </div>
      {/* Mobile top bar — no ThemePicker here; it lives in the sidebar footer */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-sidebar/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-primary" aria-hidden="true" />
          <span className="font-serif text-base font-semibold text-foreground">The Pre-Med Compass</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </header>

      {open && (
        <button
          className="fixed inset-0 z-40 bg-foreground/30 lg:hidden"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <ContinuePrompt />
      <nav
        aria-label="Page sections"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col overflow-y-auto border-r border-sidebar-border bg-sidebar transition-transform duration-200 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Sidebar header */}
        <div className="flex items-center gap-2 border-b border-sidebar-border px-5 py-4">
          <Compass className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <p className="font-serif text-base font-semibold leading-tight text-foreground">The Pre-Med Compass</p>
            <p className="text-xs text-muted-foreground">Moravian University</p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="ml-auto text-muted-foreground hover:text-foreground lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Nav links */}
        <div className="flex-1 overflow-y-auto px-3 py-4">
          {/* Back to home */}
          <div className="mb-4">
            <Link
              href={backHref}
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>

          <p className="px-3 pb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {eyebrow}
          </p>

          <ul className="space-y-0.5">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleClick(item.id)}
                  className={cn(
                    "w-full rounded-md px-3 py-2 text-left text-sm transition-colors",
                    active === item.id
                      ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                      : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
                  )}
                  aria-current={active === item.id ? "true" : undefined}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate">{item.label}</span>
                    {item.progress && (
                      <span
                        className={cn(
                          "shrink-0 text-[10px] font-semibold tabular-nums",
                          item.progress.done === item.progress.total
                            ? "text-green-600 dark:text-green-400"
                            : "text-muted-foreground",
                        )}
                      >
                        {item.progress.done}/{item.progress.total}
                      </span>
                    )}
                  </div>
                  {item.progress && item.progress.total > 0 && (
                    <div className="mt-1.5 h-0.5 overflow-hidden rounded-full bg-sidebar-border">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-300",
                          item.progress.done === item.progress.total ? "bg-green-500" : "bg-primary/60",
                        )}
                        style={{ width: `${Math.round((item.progress.done / item.progress.total) * 100)}%` }}
                      />
                    </div>
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* Other tool links */}
          <div className="mt-6 space-y-0.5 border-t border-sidebar-border pt-4">
            <p className="px-3 pb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Other Tools
            </p>
            {otherToolLinks.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-foreground"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {link.label}
                </Link>
              )
            })}
          </div>
        </div>

  {/* Footer keeps the navigation usable on small screens. */}
  <div className="border-t border-sidebar-border px-4 py-3 space-y-2 lg:hidden">
  <ThemePicker />
  <AuthButton />
  </div>
      </nav>

      <main id="main-content" className="lg:pl-72">
        <div className="relative overflow-hidden border-b border-border bg-[linear-gradient(135deg,var(--hero-start),var(--hero-mid)_58%,var(--hero-end))] px-5 py-12 text-primary-foreground md:px-8 md:py-20">
          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border border-primary-foreground/15 md:h-80 md:w-80" aria-hidden="true" />
          <div className="absolute right-20 top-12 hidden h-3 w-3 rounded-full bg-accent md:block" aria-hidden="true" />
          <div className="relative mx-auto max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground/65">{eyebrow}</p>
            <div className="mt-4 flex items-start gap-4">
              <Compass className="mt-1 hidden h-8 w-8 shrink-0 text-primary-foreground/80 sm:block" aria-hidden="true" />
              <div>
                <h1 className="font-serif text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
                {description && (
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/78 md:text-lg">{description}</p>
                )}
              </div>
            </div>
          </div>
        </div>
        {children}
      </main>
    </div>
  )
}
