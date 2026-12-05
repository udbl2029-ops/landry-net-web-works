import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowUpRight, MapPin, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout, siteContainer } from "@/components/site/SiteLayout";
import { ServicesSection } from "@/components/site/ServicesSection";
import { ProjectCTA } from "@/components/site/ProjectCTA";
import { ProjectCard, PostCard } from "@/components/site/ContentCards";
import { SectionHeading } from "@/components/site/SectionHeading";
import { NotFoundPage, ServerErrorPage } from "@/components/site/ErrorPage";
import { projectsQuery } from "@/lib/content.queries";
import { postsQuery } from "@/lib/site.queries";
import { siteHead } from "@/lib/site-head";
export const Route = createFileRoute("/")({
  loader: async ({ context }) => { await Promise.all([context.queryClient.ensureQueryData(projectsQuery), context.queryClient.ensureQueryData(postsQuery)]); },
  head: () => siteHead("Infrastructures IT, réseaux & solutions web", "Landry Net accompagne les organisations à Lubumbashi et en RDC : réseaux, cybersécurité et applications web sur mesure."),
  component: Home, errorComponent: ServerErrorPage, notFoundComponent: NotFoundPage,
});
function Home() {
  const { data: projects } = useSuspenseQuery(projectsQuery);
  const { data: posts } = useSuspenseQuery(postsQuery);
  return <SiteLayout>
    <section className="site-hero relative isolate overflow-hidden bg-ink text-ink-foreground">
      <img src="/images/datacenter-cluster.jpg" alt="Infrastructure de serveurs et équipements réseau" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="hero-shade absolute inset-0 -z-10" />
      <div className={`${siteContainer} py-16 md:py-24`}><p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary-glow"><span className="h-2 w-2 rounded-full bg-primary-glow" />Ingénierie IT & solutions web</p><h1 className="mt-7 text-5xl font-extrabold leading-tight md:text-7xl">Landry Net<span className="mt-5 block max-w-3xl font-serif text-3xl font-medium leading-tight md:text-5xl">Des infrastructures fiables.<br /><em className="text-primary-glow">Des idées qui prennent vie.</em></span></h1><p className="mt-6 max-w-xl text-base leading-relaxed text-ink-foreground/85 md:text-lg">Réseaux sécurisés, systèmes résilients et applications web sur mesure. Votre partenaire numérique à Lubumbashi et en RD Congo.</p><div className="mt-9 flex flex-wrap gap-3"><Button asChild size="lg" className="rounded-full"><Link to="/contact">Discutons de votre projet<ArrowUpRight size={18} /></Link></Button><Button asChild size="lg" variant="outline" className="rounded-full border-ink-foreground/30 bg-ink/30 text-ink-foreground hover:bg-ink/60 hover:text-ink-foreground"><Link to="/projets">Nos réalisations</Link></Button></div><p className="mt-10 flex items-center gap-2 text-xs text-ink-foreground/75"><MapPin size={15} />Lubumbashi, Haut-Katanga · RD Congo</p></div>
    </section>
    <div className="border-b border-border bg-card"><div className={`${siteContainer} grid gap-5 py-7 sm:grid-cols-3`}>{["Une approche adaptée à votre activité", "La sécurité dès la conception", "Un accompagnement de proximité"].map(t => <p key={t} className="flex items-center gap-3 text-sm font-medium"><CheckCircle2 size={21} className="shrink-0 text-primary" />{t}</p>)}</div></div>
    <ServicesSection />
    <section className="border-y border-border bg-secondary/35 py-16 md:py-24"><div className={siteContainer}><div className="flex flex-wrap items-start justify-between gap-5"><SectionHeading eyebrow="Réalisations" title="De la réflexion" accent="au terrain." description="Des solutions concrètes pour des enjeux d’infrastructure, de sécurité et de développement web." /><Button asChild variant="outline" className="rounded-full"><Link to="/projets">Toutes les réalisations<ArrowUpRight size={16} /></Link></Button></div><div className="grid gap-6 md:grid-cols-3">{projects.slice(0,3).map(p => <ProjectCard key={p.id} project={p} />)}</div></div></section>
    <section className="py-16 md:py-24"><div className={siteContainer}><div className="grid gap-10 md:grid-cols-2"><div><SectionHeading eyebrow="Notre engagement" title="La technologie doit" accent="servir votre activité." /><Button asChild variant="outline" className="rounded-full"><Link to="/a-propos">Découvrir Landry Net<ArrowUpRight size={16} /></Link></Button></div><div className="space-y-6 text-lg leading-relaxed text-muted-foreground"><p>Nous croyons aux solutions utiles, documentées et durables. De l’étude initiale à la mise en service, nous avançons avec une exigence constante : simplifier votre quotidien.</p><p className="border-l-2 border-primary pl-6 font-serif text-2xl italic text-foreground">« Une infrastructure bien pensée ne se remarque pas : elle fonctionne en continu et en silence. »</p></div></div></div></section>
    <section className="border-t border-border py-16 md:py-20"><div className={siteContainer}><SectionHeading eyebrow="Blog & ressources" title="L’expertise se partage." description="Des repères pratiques pour mieux comprendre votre environnement numérique." /><div className="grid gap-6 md:grid-cols-3">{posts.slice(0,3).map(p => <PostCard key={p.id} post={p} />)}</div></div></section><ProjectCTA />
  </SiteLayout>;
}
