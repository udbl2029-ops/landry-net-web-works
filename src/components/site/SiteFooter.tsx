import { Link } from "@tanstack/react-router";
import { ArrowUp, Github, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/portfolio";

const LOGO_URL = "/landry-net-logo.jpg";

export function SiteFooter() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="border-t border-border bg-ink text-ink-foreground">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-16 md:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 md:gap-10">
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <img src={LOGO_URL} alt="Logo Landry Net" width={40} height={40} className="h-9 w-9 shrink-0 rounded-md sm:h-10 sm:w-10" />
              <span className="font-sans text-xl font-bold uppercase tracking-wide">
                <span className="text-primary">Landry</span>{" "}
                <span className="text-ink-foreground">Net</span>
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ink-foreground/75">
              Infrastructures réseaux, cybersécurité d&apos;entreprise et développement d&apos;applications web à Lubumbashi et en RD Congo.
            </p>
            <div className="pt-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/15 bg-ink-foreground/5 px-3 py-1 text-xs text-ink-foreground/85">
                <span className="h-1.5 w-1.5 rounded-full bg-primary-glow" aria-hidden="true" />
                {profile.hours}
              </span>
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary-glow">Navigation</p>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="text-ink-foreground/75 transition-colors hover:text-ink-foreground">Accueil</Link></li>
              <li><Link to="/services" className="text-ink-foreground/75 transition-colors hover:text-ink-foreground">Nos services</Link></li>
              <li><Link to="/projets" className="text-ink-foreground/75 transition-colors hover:text-ink-foreground">Réalisations</Link></li>
              <li><Link to="/blog" className="text-ink-foreground/75 transition-colors hover:text-ink-foreground">Blog &amp; Ressources</Link></li>
              <li><Link to="/a-propos" className="text-ink-foreground/75 transition-colors hover:text-ink-foreground">À propos</Link></li>
              <li><Link to="/contact" className="text-ink-foreground/75 transition-colors hover:text-ink-foreground">Contact &amp; Devis</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary-glow">Expertises</p>
            <ul className="space-y-2.5 text-sm text-ink-foreground/75">
              <li><Link to="/projets" className="transition-colors hover:text-ink-foreground">Systèmes &amp; Réseaux Cisco</Link></li>
              <li><Link to="/projets" className="transition-colors hover:text-ink-foreground">Haute disponibilité &amp; Linux</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-ink-foreground">Cybersécurité &amp; Sauvegardes</Link></li>
              <li><Link to="/projets" className="transition-colors hover:text-ink-foreground">Sites &amp; Applications Web</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary-glow">Contact &amp; Réseaux</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-ink-foreground/75 transition-colors hover:text-ink-foreground">
                  <Mail size={15} aria-hidden="true" /> {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.phoneHref} className="inline-flex items-center gap-2 text-ink-foreground/75 transition-colors hover:text-ink-foreground">
                  <Phone size={15} aria-hidden="true" /> {profile.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-ink-foreground/70">
                <MapPin size={15} className="shrink-0" aria-hidden="true" /> {profile.location}
              </li>
            </ul>
            <div className="mt-4 flex items-center gap-2">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn Landry Net" className="grid h-9 w-9 place-items-center rounded-full border border-ink-foreground/15 bg-ink-foreground/5 text-ink-foreground/80 transition hover:border-primary-glow hover:text-ink-foreground"><Linkedin size={15} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub Landry Net" className="grid h-9 w-9 place-items-center rounded-full border border-ink-foreground/15 bg-ink-foreground/5 text-ink-foreground/80 transition hover:border-primary-glow hover:text-ink-foreground"><Github size={15} /></a>
              <a href={profile.youtube} target="_blank" rel="noreferrer" aria-label="YouTube Landry Net" className="grid h-9 w-9 place-items-center rounded-full border border-ink-foreground/15 bg-ink-foreground/5 text-ink-foreground/80 transition hover:border-primary-glow hover:text-ink-foreground"><Youtube size={15} /></a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink-foreground/10 pt-6 text-xs text-ink-foreground/65 sm:flex-row">
          <p>© {new Date().getFullYear()} Landry Net. Tous droits réservés · {profile.location}</p>
          <Button variant="ghost"
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink-foreground/15 bg-ink-foreground/5 px-3.5 py-1.5 text-ink-foreground/80 transition hover:border-primary-glow hover:text-ink-foreground"
          >
            <ArrowUp size={13} /> Haut de page
          </Button>
        </div>
      </div>
    </footer>
  );
}