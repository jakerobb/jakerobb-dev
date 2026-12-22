import BlogEntries from "@/components/ui/server/blog-entries";
import styles from "@/app/(site)/blog/page.module.css";

export default function Blog() {
  return (
    <div className={styles.page}>
      <h1>Recent blog posts</h1>
      <BlogEntries />
    </div>
  )
}
