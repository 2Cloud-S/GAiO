import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LayoutFrame } from "@/components/page-elements";
import { PostBody } from "@/components/post-body";
import { PostComments } from "@/components/post-comments";
import { PostReaction } from "@/components/post-reaction";
import { PostViews } from "@/components/post-views";
import { blogHref } from "@/lib/content";
import { buildBlogPostingJsonLd, serializeJsonLd } from "@/lib/json-ld";
import { buildPageMetadata, getBodySummary, truncateDescription } from "@/lib/seo";
import {
  defaultPostAuthor,
  getCommentsForPost,
  getInsightBySlug,
  getInsightSlugs,
} from "@/sanity/lib/posts";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getInsightSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getInsightBySlug(slug);
  if (!post) return { title: "Post not found", robots: { index: false, follow: false } };

  return buildPageMetadata({
    title: post.title,
    description: post.excerpt || getBodySummary(post.body),
    path: blogHref(post.slug),
    image: post.imageUrl ? { url: post.imageUrl, alt: post.title } : null,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt ?? post.publishedAt,
    authors: post.author === defaultPostAuthor ? undefined : [post.author],
  });
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await getInsightBySlug(slug);
  if (!post) notFound();

  const persist = post.source === "sanity";
  const comments = persist ? await getCommentsForPost(post._id) : [];

  const dateLabel = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-GB", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : post.source === "sample"
      ? "Sample insight"
      : null;

  const jsonLd = buildBlogPostingJsonLd({
    title: post.title,
    description: truncateDescription(post.excerpt || getBodySummary(post.body)),
    path: blogHref(post.slug),
    imageUrl: post.imageUrl,
    publishedAt: post.publishedAt,
    modifiedAt: post.updatedAt,
    authorName: post.author === defaultPostAuthor ? null : post.author,
  });

  return (
    <LayoutFrame>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <article>
        <header className="page-hero">
          <div className="wrap section-intro">
            <p className="eyebrow">
              {post.category}
              {post.readTime ? ` · ${post.readTime}` : ""}
              {dateLabel ? ` · ${dateLabel}` : ""}
            </p>
            <h1 className="display headline">{post.title}</h1>
            <p className="lede">{post.excerpt}</p>
            <div className="post-meta-row">
              <p className="meta">{post.author}</p>
              <PostViews
                postId={post._id}
                initialViews={post.views}
                persist={persist}
              />
            </div>
          </div>
        </header>
        <div className="section">
          <div className="wrap detail-layout">
            <div className="prose">
              <PostBody value={post.body} />
            </div>
            <aside className="reading-rail">
              <span className="meta">Your reaction</span>
              <div style={{ marginTop: "var(--space-4)" }}>
                <PostReaction
                  postId={post._id}
                  persist={persist}
                  initialLikes={post.likes}
                  initialDislikes={0}
                />
              </div>
            </aside>
          </div>
        </div>
        <div className="section section-muted">
          <div className="wrap">
            <PostComments
              postId={post._id}
              initialComments={comments}
              persist={persist}
            />
          </div>
        </div>
      </article>
    </LayoutFrame>
  );
}
