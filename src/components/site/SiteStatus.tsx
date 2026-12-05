import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const LOGO_URL = "/landry-net-logo.jpg";

export function OfflineBanner() {
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  if (!offline) return null;
  return (
    <div role="status" aria-live="polite" className="fixed inset-x-0 bottom-0 z-[60] bg-ink px-4 py-3 text-center text-sm font-semibold text-ink-foreground">
      Vous êtes hors ligne. Vérifiez votre connexion.
    </div>
  );
}

export function ImageFallback() {
  useEffect(() => {
    const onError = (e: Event) => {
      const img = e.target;
      if (!(img instanceof HTMLImageElement) || img.dataset["fallback"]) return;
      img.dataset["fallback"] = "1";
      img.src = LOGO_URL;
      img.classList.add("img-fallback");
    };
    document.addEventListener("error", onError, true);
    document.querySelectorAll("img").forEach((img) => {
      if (img.complete && img.naturalWidth === 0 && img.src) onError({ target: img } as unknown as Event);
    });
    return () => document.removeEventListener("error", onError, true);
  }, []);
  return null;
}

export function ContentLoading({ rows = 2, className = "h-64" }: { rows?: number; className?: string }) {
  return (
    <div role="status" aria-label="Chargement" className="grid gap-6 md:grid-cols-2">
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} className={`w-full rounded-2xl ${className}`} />
      ))}
    </div>
  );
}

export function ContentError({ onRetry, label = "ce contenu" }: { onRetry?: () => void; label?: string }) {
  return (
    <div role="alert" className="rounded-2xl border border-border bg-card p-6 text-center shadow-card">
      <p className="font-semibold">Impossible d&apos;afficher {label} pour le moment.</p>
      <p className="mt-1 text-sm text-muted-foreground">Vérifiez votre connexion puis réessayez.</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <RefreshCw size={16} /> Réessayer
        </button>
      )}
    </div>
  );
}