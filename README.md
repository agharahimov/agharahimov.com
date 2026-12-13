# agharahimov.com

Aghasalim Agharahimov’s personal site. Astro builds static HTML, with local CSS, Inter and Markdown content collections.

## Local development

Use Node.js 22.23.4 or later and npm.

```sh
npm ci
npm run dev -- --host 127.0.0.1
npm run check
npm run build
npm run preview -- --host 127.0.0.1
```

Open http://127.0.0.1:4321 for development. The build output is `dist/`. A static host can run `npm run build` and serve that directory at the domain root. Treat `404.html` as the custom error document. The build generates `sitemap-index.xml` and `rss.xml`.

## Edit content

| Change | Where and how |
| --- | --- |
| Add a project | Copy a Markdown file in `src/content/projects/` and rename it to the desired URL slug. Set `title`, `description`, `order`, `stack` and `repository`. Add a verified `year`, `demo` URL and local `screenshots` if available. Each screenshot needs its path under `/images/`, alt text and pixel dimensions. |
| Add academic work | Add a Markdown file to `src/content/academic/` with `title`, `description` and `order`. The filename becomes the URL slug. |
| Publish an article | Copy `src/content/blog/draft-template.md`, rename it, write the article and set its category, date and description. Set `draft: false` to include it in the index, article routes and RSS. Place optional cover photographs in `src/content/blog/images/` and use a relative path and alt text. |
| Add a blog category | Add its name to `categories` in `src/site.ts`. The schema and filter controls use that list. |
| Update experience or education | Edit `src/profile.ts`. |
| Update navigation, links or contact details | Edit `src/site.ts`. Set `photography.published` to `true` when the external portfolio is ready. |
| Replace the CV | Replace `public/cv.pdf` with the approved public PDF. Check its text and metadata for personal details before publication. |
| Add or replace the portrait | Export your photograph as `public/images/portrait.webp` with transparency preserved. For example, run `cwebp -q 93 -sharp_yuv -alpha_q 100 -metadata icc -resize 528 0 assets/portrait.png -o public/images/portrait.webp`. Update the image dimensions in `src/components/ThemeToggle.astro` if the new photo has a different aspect ratio. The homepage uses the portrait as the theme button and applies the bottom fade in CSS. Keep original assets in the ignored `assets/` directory. |

Articles support fenced code blocks with a language identifier, standard Markdown tables, `$inline math$` and `$$` display math.

Project screenshots are local WebP copies of the reference images in the project repositories. The Inter font is distributed under the SIL Open Font License through the Fontsource package.
