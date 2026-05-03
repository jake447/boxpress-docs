# Boxpress Docs

Customer-facing documentation site for [Boxpress](https://boxpress.io), the operating system for cigar shops, brands, and lounges.

Lives at **docs.boxpress.io**.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS 4 with Boxpress brand tokens
- MDX via `@next/mdx` + `@mdx-js/mdx` for content
- Fuse.js client-side fuzzy search
- next-themes (dark default)

## Local development

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```bash
npm run build
```

The `prebuild` step regenerates `public/search-index.json` from MDX frontmatter and first paragraph of each article.

## Adding articles

1. Pick or create a category under `content/<category>/`.
2. Add `<slug>.mdx` with frontmatter:

   ```mdx
   ---
   title: Your article title
   description: One-sentence description.
   category: Selling
   lastUpdated: 2026-05-03
   order: 1
   ---

   # Your article title

   ## A heading
   Paragraphs of markdown...
   ```

3. Register the article in the category's `_meta.json`:

   ```json
   {
     "articles": [
       { "slug": "your-slug", "title": "Your article title" }
     ]
   }
   ```

## MDX components available

- `<Callout type="info|warning|success|tip" title="...">...</Callout>`
- `<Steps>` and `<Step title="...">...</Step>`
- `<CodeBlock language="bash">...</CodeBlock>`
- `<TenantOnly type="shop|brand|lounge|wholesale" />`
- `<ScreenshotPlaceholder caption="..." />`
