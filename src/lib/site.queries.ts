import { queryOptions } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";
import { getPublicPost, listPublicPosts } from "./content.functions";
export type PublicPost = Awaited<ReturnType<typeof listPublicPosts>>[number];
export const postsQuery = queryOptions({ queryKey: ["public", "posts"], queryFn: () => listPublicPosts(), staleTime: 300_000 });
export const postQuery = (slug: string) => queryOptions({ queryKey: ["public", "post", slug], queryFn: async () => {
  const post = await getPublicPost({ data: { slug } });
  if (!post) throw notFound();
  return post;
}, staleTime: 300_000 });
