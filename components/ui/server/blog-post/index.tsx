import React from "react";
import styles from "./blog-post.module.css";

type BlogPostProps = {
  post: {
    slug: string
    metadata: {
      title: string
      date: Date
      description?: string
      emoji?: string
    }
    content: React.ReactElement
  }
}

export default function BlogPost({post}: BlogPostProps) {
  return (
    <article className={styles.post}>
      <p className="text-gray-500">
        {post.metadata.date.toLocaleDateString('en-US', {
          timeZone: 'UTC', // front matter dates parse as midnight UTC
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </p>
      <h1 className="border-dashed border-red-500">{post.metadata.emoji} {post.metadata.title}</h1>
      {post.content}
    </article>
  );
}
