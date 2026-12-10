import { DateLine } from "@/components/blog/DateLine";
import { UnderlinedHeading } from "@/components/blog/UnderlinedHeading";
import { BlogSection } from "@/components/blog/Section";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPosts } from "@/posts/posts";

export async function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((p) => p.slug === slug);
  if (!post) notFound();
  return {
    title: post.title,
    description: post.snippet,
    ...(post.canonical && { alternates: { canonical: post.canonical } }),
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPosts().find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article>
      <UnderlinedHeading>{post.title}</UnderlinedHeading>
      <DateLine date={post.date} />
      {post.sections.map((section) => (
        <BlogSection key={section.title} id={section.title}>
          {section.children}
        </BlogSection>
      ))}
    </article>
  );
}
