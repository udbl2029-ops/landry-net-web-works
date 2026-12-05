import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { SiteLayout, PageIntro, siteContainer } from "@/components/site/SiteLayout";
import { ProjectCard } from "@/components/site/ContentCards";
import { ProjectCTA } from "@/components/site/ProjectCTA";
import { NotFoundPage, ServerErrorPage } from "@/components/site/ErrorPage";
import { projectsQuery } from "@/lib/content.queries";
import { siteHead } from "@/lib/site-head";
export const Route = createFileRoute("/projets/")({
  validateSearch: (s: Record<string, unknown>): { categorie?: string } => typeof s["categorie"] === "string" ? { categorie: s["categorie"] } : {},
  loader: ({ context }) => context.queryClient.ensureQueryData(projectsQuery),
  head: () => siteHead("Nos réalisations", "Découvrez les réalisations Landry Net : infrastructures réseau, cybersécurité et plateformes web."),
  component: Projects, errorComponent: ServerErrorPage, notFoundComponent: NotFoundPage,
});
function Projects() {
  const { data } = useSuspenseQuery(projectsQuery); const { categorie } = Route.useSearch(); const navigate = useNavigate();
  const projects = categorie ? data.filter(p => p.tag === categorie) : data;
  return <SiteLayout><PageIntro eyebrow="Réalisations" title="Des solutions concrètes. Un impact durable." description="Explorez les études de cas qui illustrent notre approche des systèmes, des réseaux et du développement web." /><section className={`${siteContainer} py-12 md:py-16`}><div className="mb-8 flex flex-wrap items-center justify-between gap-4"><p className="text-sm text-muted-foreground">{projects.length} réalisation{projects.length > 1 ? "s" : ""}</p><label className="flex items-center gap-3 text-sm">Expertise<select aria-label="Filtrer les réalisations" value={categorie || ""} onChange={e => void navigate({ to: "/projets", search: e.target.value ? { categorie: e.target.value } : {} })} className="max-w-64 rounded-lg border border-input bg-card px-3 py-2 text-foreground"><option value="">Toutes les expertises</option>{[...new Set(data.map(p => p.tag))].filter(Boolean).map(t => <option key={t} value={t || ""}>{t}</option>)}</select></label></div><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{projects.map(p => <ProjectCard key={p.id} project={p} />)}</div>{projects.length === 0 && <p className="py-16 text-center text-muted-foreground">Aucune réalisation dans cette catégorie.</p>}</section><ProjectCTA /></SiteLayout>;
}
