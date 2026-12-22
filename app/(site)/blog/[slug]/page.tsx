import {notFound} from "next/navigation";
import {getAllSlugs, getPostBySlug} from "@/lib/server/content";
import BlogPost from '@/components/ui/server/blog-post'
import styles from "./page.module.css";
import {Metadata} from "next";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(
  {params}: BlogPostPageProps
): Promise<Metadata> {
  const post = await getPostBySlug((await params).slug);

  if (!post) return {};

  return {
    title: `${post.metadata.title} – Jake Robb`,
  };
}
export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug: string) => ({slug}));
}

export default async function BlogPostPage({params}: BlogPostPageProps) {
  const post = await getPostBySlug((await params).slug);

  if (!post) return notFound();

  return (
    <div className={styles.page}>
      <BlogPost post={post}/>
    </div>
  );
}
