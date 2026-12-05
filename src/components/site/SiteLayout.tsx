import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
export const siteContainer = "mx-auto w-full max-w-6xl px-5 md:px-8";
export function SiteLayout({ children }: { children: ReactNode }) {
  return <><SiteHeader /><main id="main-content" className="min-h-screen pt-16 md:pt-20">{children}</main><SiteFooter /></>;
}
export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <section className="border-b border-border bg-secondary/40 py-14 md:py-20"><div className={siteContainer}>
    <p className="text-xs font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
    <h1 className="mt-4 max-w-4xl font-serif text-4xl font-medium leading-tight md:text-5xl">{title}</h1>
    <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>
  </div></section>;
}
