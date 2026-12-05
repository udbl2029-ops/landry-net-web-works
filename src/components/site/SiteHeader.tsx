import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { nav } from "@/content/portfolio";

const LOGO_URL = "/landry-net-logo.jpg";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 12);
          ticking = false;
        });
        ticking = true;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (menuRef.current && !menuRef.current.contains(target) && buttonRef.current && !buttonRef.current.contains(target)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("touchstart", onOutside, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("touchstart", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? "shadow-xs" : ""
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 md:h-20 md:px-8">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-2.5 rounded-md whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <img src={LOGO_URL} alt="Logo Landry Net" width={40} height={40} className="h-9 w-9 shrink-0 rounded-md sm:h-10 sm:w-10" />
          <span className="font-sans text-lg font-bold uppercase tracking-wide sm:text-xl">
            <span className="text-primary">Landry</span>{" "}
            <span className="text-foreground">Net</span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-7 md:flex">
          {nav
            .filter((n) => !("to" in n && n.to === "/contact"))
            .map((n) =>
              "to" in n ? (
                <Link
                  key={n.label}
                  to={n.to}
                  className={`rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive(n.to) ? "font-semibold text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {n.label}
                </Link>
              ) : (
                <Link
                  key={n.label}
                  to="/"
                  hash={n.href.slice(1)}
                  className="rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() => {
                    const el = document.getElementById(n.href.slice(1));
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {n.label}
                </Link>
              ),
            )}
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden sm:inline-flex">
            <Button asChild className="rounded-full bg-gradient-primary px-5 shadow-sm">
              <Link to="/contact">Nous contacter</Link>
            </Button>
          </span>

          <Button variant="outline" size="icon"
            ref={buttonRef}
            type="button"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:bg-accent md:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>

      {open && (
        <>
          <div
            className="fixed inset-0 top-16 z-40 bg-ink/40 md:hidden"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div
            ref={menuRef}
            className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-card shadow-2xl md:hidden"
          >
            <div className="mx-auto flex max-w-lg flex-col px-5 py-3 sm:px-6">
              <nav aria-label="Navigation mobile" className="flex flex-col divide-y divide-border/60">
                {nav.map((n) => {
                  const active = "to" in n && isActive(n.to);
                  const cls = `flex min-h-13 items-center rounded-lg px-3 text-[15px] font-medium transition-colors hover:bg-muted/60 hover:text-primary ${
                    active ? "font-semibold text-primary" : "text-foreground"
                  }`;
                  return "to" in n ? (
                    <Link key={n.label} to={n.to} onClick={() => setOpen(false)} className={cls}>
                      {n.label}
                    </Link>
                  ) : (
                    <Link
                      key={n.label}
                      to="/"
                      hash={n.href.slice(1)}
                      onClick={() => {
                        setOpen(false);
                        const el = document.getElementById(n.href.slice(1));
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={cls}
                    >
                      {n.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>
        </>
      )}
    </header>
  );
}