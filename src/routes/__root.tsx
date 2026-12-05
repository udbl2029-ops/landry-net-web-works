import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  HeadContent,
  Scripts,
  useRouterState,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { NotFoundPage, ServerErrorPage } from "@/components/site/ErrorPage";
import { ImageFallback, OfflineBanner } from "@/components/site/SiteStatus";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { Toaster } from "@/components/ui/sonner";
import { isPreviewDeployment } from "@/lib/siteConfig";
import { DEFAULT_ROBOTS } from "@/lib/seo";

function NotFoundComponent() {
  return <NotFoundPage />;
}

function ErrorComponent({ error }: ErrorComponentProps) {
  console.error(error);
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return <ServerErrorPage />;
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#070c18" },
      { title: "Landry Net — Infrastructures IT, Réseaux & Solutions Web" },
      {
        name: "description",
        content: "Landry Net accompagne les organisations à Lubumbashi et en RDC : infrastructures réseaux, cybersécurité et développement d'applications web.",
      },
      { name: "author", content: "Landry Net" },
      { property: "og:site_name", content: "Landry Net" },
      { property: "og:locale", content: "fr_FR" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Landrykayoyo" },
      { name: "format-detection", content: "telephone=no" },
      { name: "robots", content: isPreviewDeployment ? "noindex, nofollow" : DEFAULT_ROBOTS },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Manrope:wght@400;500;600;700;800&display=swap",
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdmin = pathname.startsWith("/admin");

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      {!isAdmin && <WhatsAppFloat />}
      {!isAdmin && <Toaster richColors position="top-center" />}
      <OfflineBanner />
      <ImageFallback />
    </QueryClientProvider>
  );
}
