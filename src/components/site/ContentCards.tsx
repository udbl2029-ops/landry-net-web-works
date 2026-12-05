import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { PublicProject } from "@/lib/content.queries";
import type { PublicPost } from "@/lib/site.queries";
export function ProjectCard({ project }: { project: PublicProject }) {
  return <Link to="/projets/$slug" params={{ slug: project.slug }} className="group overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
    <div className="aspect-[16/10] overflow-hidden bg-secondary"><img src={project.image_url || "/images/datacenter-cluster.jpg"} alt={project.image_alt || project.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105" /></div>
    <div className="p-6"><p className="text-xs font-semibold uppercase tracking-wide text-primary">{project.tag}</p><h3 className="mt-3 flex items-start justify-between gap-4 text-xl font-bold">{project.title}<ArrowUpRight size={20} className="mt-1 shrink-0 text-primary" /></h3><p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{project.summary || project.intro}</p><div className="mt-5 flex flex-wrap gap-2">{project.technologies?.slice(0,3).map(t => <span key={t} className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground">{t}</span>)}</div></div>
  </Link>;
}
export function PostCard({ post }: { post: PublicPost }) {
  return <Link to="/blog/$slug" params={{ slug: post.slug }} className="group overflow-hidden rounded-lg border border-border bg-card hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
    <div className="aspect-[16/9] overflow-hidden bg-secondary"><img src={post.cover_url || "/images/cybersecurity-network.jpg"} alt={post.cover_alt || post.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105" /></div>
    <div className="p-6"><p className="text-xs font-semibold text-primary">{post.category} <span className="text-muted-foreground">· {post.reading_time || 3} min de lecture</span></p><h3 className="mt-3 text-xl font-bold leading-snug">{post.title}</h3><p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.summary}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Lire l’article <ArrowRight size={16} /></span></div>
  </Link>;
}
