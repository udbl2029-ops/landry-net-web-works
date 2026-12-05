import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteContainer } from "./SiteLayout";
export function ProjectCTA() {
  return <section className="border-t border-border bg-secondary/60 py-16 md:py-20"><div className={`${siteContainer} flex flex-col items-start justify-between gap-8 md:flex-row md:items-center`}><div><p className="text-xs font-semibold uppercase tracking-widest text-primary">Construisons la suite</p><h2 className="mt-3 font-serif text-3xl md:text-4xl">Votre projet mérite une <em className="text-primary">base solide.</em></h2><p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">Parlons de vos objectifs et de la solution adaptée à votre organisation.</p></div><Button asChild size="lg" className="shrink-0 rounded-full"><Link to="/contact">Parlons de votre projet<ArrowUpRight size={18} /></Link></Button></div></section>;
}
