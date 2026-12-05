import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const replySchema = z.object({
  messageId: z.string().uuid("ID de message invalide"),
  to: z.string().email("Email invalide"),
  toName: z.string().min(1).max(100),
  subject: z.string().min(1).max(200),
  body: z.string().min(1, "La réponse ne peut pas être vide").max(5000),
  originalMessage: z.string().optional(),
});

export const Route = createFileRoute("/api/reply")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const { verifyAdminRequest, jsonResponse } = await import("@/lib/server-auth");
          const auth = await verifyAdminRequest(request);
          if (!auth.authorized) {
            return jsonResponse({ error: auth.error }, auth.status);
          }

          const body = await request.json().catch(() => null);
          const parsed = replySchema.safeParse(body);
          if (!parsed.success) {
            return jsonResponse({ error: "Données invalides", details: parsed.error.flatten() }, 400);
          }

          const { messageId, body: replyBody } = parsed.data;
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

          const { error } = await supabaseAdmin
            .from("contact_messages")
            .update({
              status: "replied",
              replied_at: new Date().toISOString(),
              reply_notes: replyBody.slice(0, 500),
            })
            .eq("id", messageId);

          if (error) {
            console.error("[api/reply] DB update error:", error);
            return jsonResponse({ error: "Impossible d'enregistrer la réponse." }, 500);
          }

          return jsonResponse({ success: true });
        } catch (error) {
          console.error("[api/reply] Unexpected error:", error);
          return new Response(JSON.stringify({ error: "Échec de l'enregistrement de la réponse." }), {
            status: 500,
            headers: { "content-type": "application/json; charset=utf-8" },
          });
        }
      },
    },
  },
});