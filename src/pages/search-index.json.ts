import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import {
  blogToSearchItem,
  projectToSearchItem,
  tradingToSearchItem,
  type SearchItem,
} from "@utils/search";

export const GET: APIRoute = async () => {
  // Get all published blog posts
  const allPosts = await getCollection("blog");
  const publishedPosts = allPosts.filter((post) => !post.data.draft);

  // Get all published projects
  const allProjects = await getCollection("projects");
  const publishedProjects = allProjects.filter(
    (project) => !project.data.draft,
  );

  // Trading curriculum chapters
  const tradingEntries = await getCollection("trading");

  // Build search index
  const searchIndex: SearchItem[] = [
    ...publishedPosts.map(blogToSearchItem),
    ...publishedProjects.map(projectToSearchItem),
    ...tradingEntries.map(tradingToSearchItem),
    {
      type: "page",
      slug: "2026-year-rewind",
      title: "2026 Year Rewind",
      description: "Tapan Meena’s 2026: First, Nanchaku, snow, trekking, international travel, favorites, and around 800,000 steps.",
      url: "/life/rewind/2026",
      tags: ["rewind", "2026", "life", "firsts", "favorites"],
      category: "life",
    },
  ];

  return new Response(JSON.stringify(searchIndex), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
};
