import type { Metadata } from "next";
import { getPKPosts } from "@/lib/queries";
import { BlogClient } from "./BlogClient";

export const metadata: Metadata = {
  title: "Field Stories & News | Arrahman Welfare Foundation Pakistan",
  description:
    "Read the latest updates, field stories, and community impact reports from Arrahman Welfare Foundation across Pakistan.",
  alternates: {
    canonical: "/blog",
  },
};

export const revalidate = 60;

export default async function BlogPage() {
  const allPosts = await getPKPosts();
  return <BlogClient posts={allPosts} />;
}
