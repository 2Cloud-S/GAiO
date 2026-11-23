import type { Metadata } from "next"
import type { PortableTextBlock } from "next-sanity"
import { absoluteUrl, siteName, siteTagline } from "@/lib/site"

export const MAX_DESCRIPTION_LENGTH = 160

const OG_IMAGE_WIDTH = 1200
const OG_IMAGE_HEIGHT = 630

export const defaultOgTitle = `${siteName} — Generative AI Optimization`

export const defaultOgImage = {
  url: "/opengraph-image",
  width: OG_IMAGE_WIDTH,
  height: OG_IMAGE_HEIGHT,
  alt: defaultOgTitle,
}

type PageImage = {
  url: string
  alt?: string
}

type PageMetadataInput = {
  /** Omit on the homepage to use the default title. */
  title?: string
  description?: string | null
  /** Site-relative path used for the canonical URL, e.g. "/services". */
  path: string
  image?: PageImage | null
  type?: "website" | "article"
  publishedTime?: string | null
  modifiedTime?: string | null
  authors?: string[]
}

/** Collapses whitespace and trims to a search-snippet-friendly length on a word boundary. */
export const truncateDescription = (
  text: string | null | undefined,
  maxLength = MAX_DESCRIPTION_LENGTH,
): string | undefined => {
  const clean = text?.replace(/\s+/g, " ").trim()
  if (!clean) return undefined
  if (clean.length <= maxLength) return clean

  const hardCut = clean.slice(0, maxLength - 1)
  const lastSpace = hardCut.lastIndexOf(" ")
  const wordCut = lastSpace > maxLength * 0.6 ? hardCut.slice(0, lastSpace) : hardCut
  return `${wordCut.replace(/[\s,;:.\-–—]+$/, "")}…`
}

/** First non-empty paragraph of a post body, used when a post has no excerpt. */
export const getBodySummary = (
  body: PortableTextBlock[] | string[] | undefined,
): string | undefined => {
  if (!body) return undefined

  for (const block of body) {
    if (typeof block === "string") {
      if (block.trim()) return block
      continue
    }
    if (block._type !== "block" || (block.style && block.style !== "normal")) continue
    const text = block.children
      .map((child) => ("text" in child && typeof child.text === "string" ? child.text : ""))
      .join("")
      .trim()
    if (text) return text
  }
  return undefined
}

/**
 * Builds canonical, Open Graph and Twitter metadata together.
 * Next.js replaces (not merges) `openGraph` from the layout, so every page must set it in full.
 */
export const buildPageMetadata = ({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
}: PageMetadataInput): Metadata => {
  const resolvedDescription = truncateDescription(description) ?? siteTagline
  const canonical = absoluteUrl(path)
  const ogTitle = title ? `${title} | ${siteName}` : defaultOgTitle
  const ogImage = image
    ? { url: image.url, alt: image.alt ?? ogTitle }
    : defaultOgImage

  return {
    ...(title ? { title } : {}),
    description: resolvedDescription,
    alternates: { canonical },
    openGraph: {
      type,
      siteName,
      locale: "en_US",
      url: canonical,
      title: ogTitle,
      description: resolvedDescription,
      images: [ogImage],
      ...(type === "article"
        ? {
            publishedTime: publishedTime ?? undefined,
            modifiedTime: modifiedTime ?? undefined,
            authors,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: resolvedDescription,
      images: [ogImage.url],
    },
  }
}
