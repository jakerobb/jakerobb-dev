import React from "react";
import BlogEntry from "@/components/ui/server/blog-entry";
import Icon from "@/components/ui/server/icon";
import { getAllPosts } from '@/lib/server/content';

type BlogEntriesProps = {
  recent?: number
  compact?: boolean
  size?: number
};

export default async function BlogEntries({
  recent = 999,
  size = 100,
  compact = false,
}: BlogEntriesProps) {
  const posts = await getAllPosts();

  const entries = posts.map((post) => (
    <BlogEntry
      key={post.id}
      id={post.id}
      title={post.metadata.title}
      char={post.metadata.emoji}
      imgSrc={post.metadata.imgSrc}
      date={post.metadata.date.toISOString().slice(0, 10)}
      href={post.href}
      tags={post.metadata.tags}
      size={size}
      compact={compact}
    />
  ));

  const recentEntries = entries.slice(0, recent);
  if (entries.length > recent) {
    recentEntries.push(
      <div key="more" className="text-right mt-4">
        <Icon
          id="more-blog-posts"
          char="➡️"
          label="Show more posts"
          href="/blog"
          size={35}
          horizontal={compact}
        />
      </div>
    );
  }

  return recentEntries;
}
