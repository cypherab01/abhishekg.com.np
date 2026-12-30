import { Section } from "@/components/layout/section";
import { BlogShowcase } from "@/components/sections/blog-showcase";
import { BLOG_SITE_URL, type BlogPost } from "@/lib/blog";

export function BlogSection({
  latest,
  mostViewed,
  mostLiked,
}: {
  latest: BlogPost[];
  mostViewed: BlogPost[];
  mostLiked: BlogPost[];
}) {
  if (latest.length === 0 && mostViewed.length === 0 && mostLiked.length === 0) {
    return null;
  }

  return (
    <Section
      id="writing"
      title="Writing"
      aside={
        <a href={BLOG_SITE_URL} className="site-link inline-block py-2">
          Read the blog
        </a>
      }
    >
      <BlogShowcase
        latest={latest}
        mostViewed={mostViewed}
        mostLiked={mostLiked}
      />
    </Section>
  );
}
