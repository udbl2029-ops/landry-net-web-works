import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteLayout, siteContainer } from "@/components/site/SiteLayout";
import { ProjectCTA } from "@/components/site/ProjectCTA";
import { NotFoundPage, ServerErrorPage } from "@/components/site/ErrorPage";
import { Button } from "@/components/ui/button";
import { projectQuery } from "@/lib/content.queries";
import { normalizeProjectContent, sanitizeProjectHtml } from "@/lib/project-content";
import { siteHead } from "@/lib/site-head";
export const Route = createFileRoute("/projets/$slug")({
  loader: async ({ context, params }) => { const p = await context.queryClient.ensureQueryData(projectQuery(params.slug)); if (!p) throw notFound(); return p; },
  head: ({ loaderData: p }) => siteHead(p?.title || "Réalisation introuvable", p?.summary || p?.intro || "Étude de cas Landry Net.", p?.image_url),
  component: Project, errorComponent: ServerErrorPage, notFoundComponent: NotFoundPage,
});
function Project() {
  const { slug } = Route.useParams(); const { data: p } = useSuspenseQuery(projectQuery(slug)); if (!p) return <NotFoundPage />;
  const content = normalizeProjectContent(p.content);
  return <SiteLayout><article className={`${siteContainer} py-12 md:py-16`}><Button asChild variant="link" className="px-0"><Link to="/projets"><ArrowLeft size={16} />Toutes les réalisations</Link></Button><p className="mt-8 text-xs font-semibold uppercase tracking-widest text-primary">{p.tag} / Étude de cas</p><h1 className="mt-4 max-w-4xl font-serif text-4xl font-medium leading-tight md:text-5xl">{p.title}</h1><p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">{p.intro || p.summary}</p><div className="mt-6 flex flex-wrap gap-2">{p.technologies?.map(t => <span key={t} className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">{t}</span>)}</div><img src={p.image_url || "/images/datacenter-cluster.jpg"} alt={p.image_alt || p.title} className="my-10 aspect-[16/9] w-full rounded-lg object-cover" /><div className="project-prose max-w-4xl" dangerouslySetInnerHTML={{ __html: sanitizeProjectHtml(content.html) }} />{p.external_url && /^https:\/\//.test(p.external_url) && <Button asChild className="mt-8 rounded-full"><a href={p.external_url} target="_blank" rel="noreferrer">Visiter la plateforme<ArrowUpRight size={16} /></a></Button>}</article><ProjectCTA /></SiteLayout>;
}
