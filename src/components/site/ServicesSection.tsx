import { Link } from "@tanstack/react-router";
import { Network, ShieldCheck, Code2, Check, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { servicesOffer } from "@/content/portfolio";
import { SectionHeading } from "./SectionHeading";
import { siteContainer } from "./SiteLayout";
const icons = [Network, ShieldCheck, Code2];
export function ServicesSection() {
  return <section id="services" className="py-16 md:py-24"><div className={siteContainer}>
    <SectionHeading eyebrow={servicesOffer.eyebrow} title={servicesOffer.title} accent={servicesOffer.accent} description={servicesOffer.lead} />
    <div className="grid gap-6 md:grid-cols-3">{servicesOffer.items.map((s,i) => { const Icon = icons[i] || Network; return <article key={s.tag} className="pillar-card flex flex-col rounded-lg border border-border bg-card p-7"><Icon size={30} className="text-primary" /><p className="mt-7 text-xs font-semibold uppercase tracking-wide text-muted-foreground">0{i+1} / {s.tag}</p><h3 className="mt-3 text-xl font-bold">{s.title}</h3><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.description}</p><ul className="my-6 space-y-3">{s.deliverables.map(d => <li key={d} className="flex gap-2 text-sm"><Check size={16} className="shrink-0 text-primary" />{d}</li>)}</ul><Button asChild variant="link" className="mt-auto justify-start px-0"><Link to={s.linkHref}>{s.linkText}<ArrowUpRight size={16} /></Link></Button></article>; })}</div>
  </div></section>;
}
