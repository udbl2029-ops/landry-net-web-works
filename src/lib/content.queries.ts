import { queryOptions } from "@tanstack/react-query";
import {
  getPublishedProject,
  listPublishedCertifications,
  listPublishedExperiences,
  listPublishedProjects,
} from "@/lib/content.functions";
import { supabase } from "@/integrations/supabase/client";

export type PublicProject = Awaited<ReturnType<typeof listPublishedProjects>>[number];
export type PublicExperience = Awaited<ReturnType<typeof listPublishedExperiences>>[number];
export type PublicCertification = Awaited<ReturnType<typeof listPublishedCertifications>>[number];

const STALE_MS = 5 * 60_000;

export const projectsQuery = queryOptions({
  queryKey: ["public", "projects"],
  queryFn: () => listPublishedProjects(),
  staleTime: STALE_MS,
});

export const experiencesQuery = queryOptions({
  queryKey: ["public", "experiences"],
  queryFn: () => listPublishedExperiences(),
  staleTime: STALE_MS,
});

export const certificationsQuery = queryOptions({
  queryKey: ["public", "certifications"],
  queryFn: () => listPublishedCertifications(),
  staleTime: STALE_MS,
});

export const projectQuery = (slug: string) =>
  queryOptions({
    queryKey: ["public", "project", slug],
    queryFn: () => getPublishedProject({ data: { slug } }),
    staleTime: STALE_MS,
  });

export const BRANDS_KEY = "partner_brands";

export interface PublicBrand {
  id: string;
  name: string;
  logo_url?: string | null;
  published: boolean;
  sort_order: number;
}

export const brandsQuery = queryOptions({
  queryKey: ["public", "brands"],
  queryFn: async (): Promise<PublicBrand[]> => {
    const { data } = await supabase.from("app_settings").select("value").eq("key", BRANDS_KEY).maybeSingle();
    if (data?.value && Array.isArray(data.value) && data.value.length > 0) {
      return (data.value as unknown as PublicBrand[])
        .filter((b) => b.published !== false)
        .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
    }
    const { brands: defaultBrands } = await import("@/content/portfolio");
    return defaultBrands.map((b, i) => ({
      id: `default-${i}`,
      name: b.name,
      logo_url: null,
      published: true,
      sort_order: i,
    }));
  },
  staleTime: STALE_MS,
});

export const IMMERSION_KEY = "gallery_immersion";

export interface PublicImmersionItem {
  id: string;
  title: string;
  tag: string;
  image_url: string;
  image_alt?: string | null;
  published: boolean;
  sort_order: number;
}

export const immersionQuery = queryOptions({
  queryKey: ["public", "immersion"],
  queryFn: async (): Promise<PublicImmersionItem[]> => {
    const { data } = await supabase.from("app_settings").select("value").eq("key", IMMERSION_KEY).maybeSingle();
    if (data?.value && Array.isArray(data.value) && data.value.length > 0) {
      return (data.value as unknown as PublicImmersionItem[])
        .filter((item) => item.published !== false)
        .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
    }
    return [];
  },
  staleTime: STALE_MS,
});