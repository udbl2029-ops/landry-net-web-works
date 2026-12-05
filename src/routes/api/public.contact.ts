import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Le nom est requis").max(100),
  email: z.string().trim().email("Email invalide").max(255),
  subject: z.string().trim().min(1, "L'objet du message est requis").max(200),
  phone: z.string().trim().max(50).optional().nullable(),
  message: z.string().trim().min(10, "Message trop court (10 caractères minimum)").max(3000),
});

export const Route = createFileRoute("/api/public/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = await request.json().catch(() => null);
          const parsed = contactSchema.safeParse(body);

          if (!parsed.success) {
            return json({ error: "Veuillez vérifier les champs du formulaire.", details: parsed.error.flatten() }, 400);
          }

          const { name, email, subject, phone, message } = parsed.data;
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

          const formattedMessage = [
            `[Objet : ${subject}]`,
            phone ? `[Téléphone : ${phone}]` : null,
            "",
            message,
          ]
            .filter((line) => line !== null)
            .join("\n");

          const { error: insertError } = await supabaseAdmin.from("contact_messages").insert({
            name,
            email,
            message: formattedMessage,
            status: "unread",
          });

          if (insertError) {
            console.error("[api/contact] DB insert error:", insertError);
            return json({ error: "Impossible d'enregistrer votre message pour le moment." }, 500);
          }

          // Notification Telegram optionnelle (non-bloquante)
          try {
            const { sendTelegramNotification } = await import("@/lib/telegram.server");
            const tgMsg = [
              "<b>[Nouveau message — Site Web Landry Net]</b>",
              "",
              `<b>Expéditeur :</b> ${escapeHtml(name)}`,
              `<b>Email :</b> ${escapeHtml(email)}`,
              phone ? `<b>Téléphone :</b> ${escapeHtml(phone)}` : null,
              `<b>Objet :</b> ${escapeHtml(subject)}`,
              "",
              "<b>Message :</b>",
              escapeHtml(message.slice(0, 1200)),
            ]
              .filter(Boolean)
              .join("\n");
            void sendTelegramNotification(tgMsg);
          } catch {
            // Ne bloque jamais la réponse
          }

          return json({ success: true, message: "Votre message a bien été envoyé à l'équipe Landry Net." });
        } catch (error) {
          console.error("[api/contact] Unexpected error:", error);
          return json({ error: "Échec de l'envoi du message. Veuillez réessayer ultérieurement." }, 500);
        }
      },
    },
  },
});

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}