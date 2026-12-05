import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { SiteLayout, PageIntro, siteContainer } from "@/components/site/SiteLayout";
import { PostCard } from "@/components/site/ContentCards";
import { NotFoundPage, ServerErrorPage } from "@/components/site/ErrorPage";
import { postsQuery } from "@/lib/site.queries";
import { siteHead } from "@/lib/site-head";
export const Route = createFileRoute("/blog/")({
  validateSearch: (s: Record<string, unknown>): { categorie?: string } => typeof s["categorie"] === "string" ? { categorie: s["categorie"] } : {},
  loader: ({ context }) => context.queryClient.ensureQueryData(postsQuery),
  head: () => siteHead("Blog & ressources", "Guides pratiques et articles Landry Net sur les réseaux, la cybersécurité et les applications web."),
  component: Blog, errorComponent: ServerErrorPage, notFoundComponent: NotFoundPage,
});
function Blog() {
  const { data } = useSuspenseQuery(postsQuery); const { categorie } = Route.useSearch(); const navigate = useNavigate();
  const posts = categorie ? data.filter(p => p.category === categorie) : data;
  return <SiteLayout><PageIntro eyebrow="Blog & ressources" title="Comprendre aujourd’hui. Mieux décider demain." description="Analyses, conseils terrain et guides pratiques pour faire évoluer votre environnement informatique." /><section className={`${siteContainer} py-12 md:py-16`}><div className="mb-8 flex flex-wrap items-center justify-between gap-4"><p className="text-sm text-muted-foreground">{posts.length} article{posts.length > 1 ? "s" : ""}</p><select aria-label="Filtrer les articles" value={categorie || ""} onChange={e => void navigate({ to: "/blog", search: e.target.value ? { categorie: e.target.value } : {} })} className="max-w-64 rounded-lg border border-input bg-card px-3 py-2 text-sm"><option value="">Tous les sujets</option>{[...new Set(data.map(p => p.category))].filter(Boolean).map(c => <option key={c} value={c || ""}>{c}</option>)}</select></div><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{posts.map(p => <PostCard key={p.id} post={p} />)}</div>{!posts.length && <p className="py-16 text-center text-muted-foreground">Aucun article dans cette catégorie.</p>}</section></SiteLayout>;
}
