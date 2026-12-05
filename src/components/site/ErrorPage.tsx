import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { profile } from "@/content/portfolio";

export const errorBtn = {
  primary:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  outline:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  whatsapp:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold text-whatsapp-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
};

export function DisconnectedIllustration() {
  return (
    <svg viewBox="0 0 320 120" className="h-auto w-full max-w-xs" role="img" aria-label="Câble réseau débranché">
      <g fill="none" strokeLinecap="round" strokeWidth="4">
        <path d="M40 60 H120" className="stroke-primary" />
        <path d="M200 60 H280" className="stroke-muted-foreground" />
        <path d="M150 44 l6 -10 M160 40 v-14 M170 44 l-6 -10" className="stroke-primary" strokeWidth="3" />
        <path d="M150 76 l6 10 M160 80 v14 M170 76 l-6 10" className="stroke-primary" strokeWidth="3" />
      </g>
      <rect x="118" y="48" width="24" height="24" rx="4" className="fill-primary" />
      <rect x="142" y="54" width="6" height="4" className="fill-primary" />
      <rect x="142" y="62" width="6" height="4" className="fill-primary" />
      <rect x="178" y="48" width="24" height="24" rx="4" className="fill-card stroke-muted-foreground" strokeWidth="3" />
      <circle cx="32" cy="60" r="16" className="fill-primary" />
      <circle cx="288" cy="60" r="16" className="fill-muted-foreground" />
    </svg>
  );
}

type Props = {
  code?: string;
  title: string;
  text: ReactNode;
  actions: ReactNode;
  tabTitle: string;
};

export function ErrorPage({ code, title, text, actions, tabTitle }: Props) {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-background text-foreground">
      <title>{tabTitle}</title>
      <meta name="robots" content="noindex" />
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 pb-16 pt-28 text-center md:px-8 md:pt-32">
        <DisconnectedIllustration />
        {code && (
          <p className="mt-6 bg-gradient-primary bg-clip-text text-7xl font-extrabold leading-none tracking-tight text-transparent md:text-8xl" aria-hidden="true">
            {code}
          </p>
        )}
        <h1 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight md:text-4xl">{title}</h1>
        <div className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{text}</div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">{actions}</div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function NotFoundPage() {
  return (
    <ErrorPage
      code="404"
      tabTitle="Page introuvable — Landry Net"
      title="Cette page est introuvable"
      text={<p>Le lien est peut-être incorrect ou la page a été déplacée. Tout le reste du site Landry Net reste accessible.</p>}
      actions={
        <>
          <Link to="/" className={errorBtn.primary}>Retour à l&apos;accueil</Link>
          <Link to="/projets" className={errorBtn.outline}>Nos réalisations</Link>
          <Link to="/contact" className={errorBtn.outline}>Nous contacter</Link>
        </>
      }
    />
  );
}

export function ServerErrorPage() {
  return (
    <ErrorPage
      tabTitle="Erreur — Landry Net"
      title="Oups, quelque chose s'est mal passé"
      text={<p>Un problème inattendu empêche l&apos;affichage de cette page. Rechargez-la ou contactez directement l&apos;équipe Landry Net.</p>}
      actions={
        <>
          <button type="button" onClick={() => window.location.reload()} className={errorBtn.primary}>Recharger la page</button>
          <a href="/" className={errorBtn.outline}>Retour à l&apos;accueil</a>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer" className={errorBtn.whatsapp}>Contacter sur WhatsApp</a>
        </>
      }
    />
  );
}