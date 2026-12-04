import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { news } from "@/lib/media";
import { Article } from "@/components/media/Article";

export function generateStaticParams() {
  return news.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news-events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = news.find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function PostPage({ params }: PageProps<"/news-events/[slug]">) {
  const { slug } = await params;
  const post = news.find((p) => p.slug === slug);
  if (!post) notFound();
  const related = news.filter((p) => p.slug !== slug).slice(0, 3);
  return <Article post={post} section={{ label: "News & events", href: "/news-events" }} base="/news-events" related={related} />;
}
