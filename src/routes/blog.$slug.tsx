import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { SiteLayout, siteContainer } from "@/components/site/SiteLayout";
import { ProjectCTA } from "@/components/site/ProjectCTA";
import { NotFoundPage, ServerErrorPage } from "@/components/site/ErrorPage";
import { Button } from "@/components/ui/button";
import { postQuery } from "@/lib/site.queries";
import { normalizeProjectContent, sanitizeProjectHtml } from "@/lib/project-content";
import { siteHead } from "@/lib/site-head";
export const Route = createFileRoute("/blog/$slug")({ loader: ({ context, params }) => context.queryClient.ensureQueryData(postQuery(params.slug)), head: ({ loaderData: p }) => siteHead(p?.title || "Article introuvable", p?.summary || "Ressources techniques Landry Net.", p?.cover_url), component: Post, errorComponent: ServerErrorPage, notFoundComponent: NotFoundPage });
function Post() {
  const { slug } = Route.useParams(); const { data: p } = useSuspenseQuery(postQuery(slug));
  return <SiteLayout><article className={`${siteContainer} py-12 md:py-16`}><Button asChild variant="link" className="px-0"><Link to="/blog"><ArrowLeft size={16} />Tous les articles</Link></Button><p className="mt-8 text-xs font-semibold uppercase tracking-widest text-primary">{p.category} · {p.reading_time || 3} min de lecture</p><h1 className="mt-4 max-w-4xl font-serif text-4xl font-medium leading-tight md:text-5xl">{p.title}</h1><p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">{p.summary}</p><p className="mt-5 text-sm text-muted-foreground">Par Landry Net {p.published_at ? `· ${new Date(p.published_at).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}` : ""}</p>{p.cover_url && <img src={p.cover_url} alt={p.cover_alt || p.title} className="my-10 aspect-[16/9] w-full rounded-lg object-cover" />}<div className="project-prose mt-10 max-w-4xl" dangerouslySetInnerHTML={{ __html: sanitizeProjectHtml(normalizeProjectContent(p.content).html) }} /></article><ProjectCTA /></SiteLayout>;
}
