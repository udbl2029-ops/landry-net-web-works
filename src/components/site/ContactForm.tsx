import { useState, type FormEvent } from "react";
import { z } from "zod";
import { CheckCircle2, MessageSquare, Send } from "lucide-react";
import { profile } from "@/content/portfolio";
import { errorBtn } from "@/components/site/ErrorPage";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const schema = z.object({
  name: z.string().trim().min(1, "Veuillez indiquer votre nom").max(100, "100 caractères maximum"),
  email: z.string().trim().min(1, "Veuillez indiquer votre email").email("Adresse email invalide").max(255, "255 caractères maximum"),
  phone: z.string().trim().max(50, "50 caractères maximum").optional(),
  subject: z.string().trim().min(1, "Veuillez préciser l'objet").max(200, "200 caractères maximum"),
  message: z.string().trim().min(10, "Message trop court (10 caractères minimum)").max(3000, "3000 caractères maximum"),
});

type Errors = Partial<Record<"name" | "email" | "phone" | "subject" | "message", string>>;

const fieldBase =
  "w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary sm:px-4 sm:py-3 sm:text-base";

async function sendMessage(data: z.infer<typeof schema>) {
  const response = await fetch("/api/public/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const errorData = (await response.json().catch(() => ({}))) as { error?: string };
    throw new Error(errorData.error || "Impossible d'envoyer le message pour le moment.");
  }
}

export function ContactForm({ darkSurface = false }: { darkSurface?: boolean }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [sentInfo, setSentInfo] = useState<{ name: string; subject: string } | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const result = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!result.success) {
      const nextErrors: Errors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof Errors;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      });
      setErrors(nextErrors);
      setStatus("idle");
      form.querySelector<HTMLElement>(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus();
      return;
    }

    setErrors({});
    setServerError(null);
    setStatus("sending");
    try {
      await sendMessage(result.data);
      setSentInfo({ name: result.data.name, subject: result.data.subject });
      setStatus("sent");
      setConfirmOpen(true);
      form.reset();
    } catch (error) {
      console.error(error);
      setServerError(error instanceof Error ? error.message : "Erreur lors de l'envoi");
      setStatus("failed");
    }
  }

  return (
    <>
      <form onSubmit={onSubmit} noValidate className="space-y-3.5">
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="sr-only">Nom complet ou organisation</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Votre nom ou entreprise" className={fieldBase} aria-invalid={!!errors.name} />
            {errors.name && <p className="mt-1 text-xs font-medium text-destructive">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="contact-email" className="sr-only">Adresse email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="votre.email@entreprise.com" className={fieldBase} aria-invalid={!!errors.email} />
            {errors.email && <p className="mt-1 text-xs font-medium text-destructive">{errors.email}</p>}
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-phone" className="sr-only">Téléphone (optionnel)</label>
            <input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="Téléphone / WhatsApp (optionnel)" className={fieldBase} />
          </div>
          <div>
            <label htmlFor="contact-subject" className="sr-only">Objet de la demande</label>
            <input id="contact-subject" name="subject" type="text" placeholder="Objet : Réseau, Cybersécurité, Web…" className={fieldBase} aria-invalid={!!errors.subject} />
            {errors.subject && <p className="mt-1 text-xs font-medium text-destructive">{errors.subject}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className="sr-only">Votre besoin</label>
          <textarea id="contact-message" name="message" rows={4} placeholder="Décrivez votre besoin, vos délais ou le contexte de votre organisation…" className={`${fieldBase} resize-y`} aria-invalid={!!errors.message} />
          {errors.message && <p className="mt-1 text-xs font-medium text-destructive">{errors.message}</p>}
        </div>

        <Button
          type="submit"
          disabled={status === "sending"}
          aria-busy={status === "sending"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:py-3.5 sm:text-base"
        >
          {status === "sending" ? (
            <><span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" /><span>Envoi en cours…</span></>
          ) : (
            <><Send size={16} /><span>Envoyer ma demande</span></>
          )}
        </Button>

        <div aria-live="polite">
          {status === "failed" && (
            <div role="alert" className="space-y-3 rounded-xl border border-destructive/40 bg-card p-4 text-card-foreground">
              <p className="text-sm font-semibold text-destructive">
                {serverError || "Votre message n'a pas pu être envoyé. Vous pouvez réessayer ou nous écrire sur WhatsApp."}
              </p>
              <a href={profile.whatsapp} target="_blank" rel="noreferrer" className={errorBtn.whatsapp}>
                Écrire sur WhatsApp
              </a>
            </div>
          )}
        </div>
      </form>

      <p className={`mt-4 border-t pt-3.5 text-center text-xs sm:text-sm ${darkSurface ? "border-ink-foreground/15 text-ink-foreground/75" : "border-border/60 text-muted-foreground"}`}>
        Besoin d&apos;une réponse rapide ?{" "}
        <a href={profile.whatsapp} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1 font-semibold hover:underline ${darkSurface ? "text-primary-glow" : "text-primary"}`}>
          <MessageSquare size={14} aria-hidden /> Discuter sur WhatsApp
        </a>
      </p>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="max-w-md rounded-3xl border-border bg-card p-6 text-center shadow-xl sm:p-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary ring-8 ring-primary/5">
            <CheckCircle2 size={36} className="stroke-[2.2]" />
          </div>
          <DialogHeader className="mt-4 space-y-2 text-center sm:text-center">
            <DialogTitle className="text-center text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              Demande bien reçue
            </DialogTitle>
            <DialogDescription className="text-center text-sm leading-relaxed text-muted-foreground">
              {sentInfo?.name ? (
                <>Merci <strong className="text-foreground">{sentInfo.name}</strong> ! Votre message concernant <strong className="text-foreground">« {sentInfo.subject} »</strong> a été transmis à l&apos;équipe Landry Net. Nous vous répondrons sous 24h ouvrées.</>
              ) : (
                "Merci ! Votre message a bien été transmis à Landry Net. Nous vous répondrons sous 24 heures ouvrées."
              )}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-6 flex justify-center">
            <Button type="button" onClick={() => setConfirmOpen(false)} className="w-full rounded-full bg-primary py-2.5 font-semibold text-primary-foreground">
              Fermer
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}