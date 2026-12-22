import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';
import {compileMDX} from 'next-mdx-remote/rsc';
import Image from 'next/image';
import remarkGfm from 'remark-gfm'
const CONTENT_DIR = path.join(process.cwd(), 'content', 'blog')

export async function getAllSlugs() {
  const files = await fs.readdir(CONTENT_DIR)
  return files
    .filter(f => f.endsWith('.mdx'))
    .map(f => f.replace(/\.mdx$/, ''))
}

export async function getPostBySlug(slug: string) {
  try {
    const filePath = path.join(CONTENT_DIR, `${slug}.mdx`)
    const source = await fs.readFile(filePath, 'utf8')
    const {content, data} = matter(source)

    const mdx = await compileMDX({
      source: content,
      options: {
        parseFrontmatter: false,
        // By default, it silently removes anything in braces, such as width={600}. That's meant for untrusted authors.
        blockJS: false,
        mdxOptions: {
          remarkPlugins: [remarkGfm],
        },
      },
      components: {
        Image: Image,
      }
    })

    return {
      slug,
      metadata: data as {
        title: string
        date: Date
        description?: string
        emoji?: string
        imgSrc?: string
        tags?: string[]
      },
      content: mdx.content,
    }
  } catch (err) {
    console.error(`Error fetching post for slug ${slug}:`, err)
    return null
  }
}

export async function getAllPosts() {
  const slugs = await getAllSlugs()
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const filePath = path.join(CONTENT_DIR, `${slug}.mdx`)
      const source = await fs.readFile(filePath, 'utf8')
      const { data } = matter(source)

      return {
        id: slug,
        slug,
        metadata: data as {
          title: string
          date: Date
          description?: string
          emoji?: string
          tags?: string[]
          imgSrc?: string
        },
        href: `/blog/${slug}`,
      }
    })
  )

  // sort descending by date
  return posts.sort((a, b) => new Date(b.metadata.date).getTime() - new Date(a.metadata.date).getTime())
}
