import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/SiteLayout";
import { ServicesSection } from "@/components/site/ServicesSection";
import { ProjectCTA } from "@/components/site/ProjectCTA";
import { siteHead } from "@/lib/site-head";
export const Route = createFileRoute("/services")({ head: () => siteHead("Nos services", "Systèmes et réseaux, cybersécurité et développement web : les expertises Landry Net pour votre organisation."), component: Services });
function Services() { return <SiteLayout><PageIntro eyebrow="Nos expertises" title="Votre environnement numérique, de bout en bout." description="Des solutions adaptées à vos besoins, à votre équipe et aux réalités du terrain." /><ServicesSection /><ProjectCTA /></SiteLayout>; }
