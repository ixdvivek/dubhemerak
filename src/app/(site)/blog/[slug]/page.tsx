import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blog } from "@/lib/media";
import { Article } from "@/components/media/Article";

export function generateStaticParams() {
  return blog.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = blog.find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = blog.find((p) => p.slug === slug);
  if (!post) notFound();
  const related = blog.filter((p) => p.slug !== slug).slice(0, 3);
  return <Article post={post} section={{ label: "Blog", href: "/blog" }} base="/blog" related={related} />;
}
