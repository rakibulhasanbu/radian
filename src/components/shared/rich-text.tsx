import { generateHTML } from "@tiptap/html"
import StarterKit from "@tiptap/starter-kit"

import type { TipTapContent } from "@/data/types"
import { cn } from "@/lib/utils"

/** Extensions shared by the scraper (HTML -> JSON) and this renderer (JSON -> HTML). */
export const richTextExtensions = [StarterKit]

type RichTextProps = {
  content: TipTapContent | null
  className?: string
}

/**
 * Read-only renderer for TipTap / ProseMirror JSON stored in the data layer
 * (product details, blog bodies). Server component — no editor is mounted.
 */
export function RichText({ content, className }: RichTextProps) {
  if (!content) return null

  const html = generateHTML(content as Record<string, unknown>, richTextExtensions)

  return (
    <div
      className={cn(
        "prose prose-neutral max-w-none prose-headings:font-semibold prose-a:text-[var(--radian-secondary)]",
        className,
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
