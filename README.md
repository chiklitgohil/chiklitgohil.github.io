# chiklitgohil.github.io

Portfolio site built with Astro and Tailwind CSS.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## How to update this site

All content is Markdown in `src/content`. To add something, copy a template into
the right folder, fill in the fields between the `---` lines, and write the text
below them.

| To add a      | Copy                     | To                                    |
| ------------- | ------------------------ | ------------------------------------- |
| Project       | `templates/project.md`   | `src/content/projects/my-project.md`  |
| Job           | `templates/work.md`      | `src/content/work/my-job.md`          |
| Blog post     | `templates/blog-post.md` | `src/content/blog/my-post/index.md`   |
| Project story | `templates/project-story.md` | `src/content/blog/my-project/index.md` |
| Tweet         | `templates/tweet.md`     | `src/content/posts/twitter/my-tweet.md` |
| YouTube video | `templates/video.md`     | `src/content/posts/youtube/my-video.md` |

- **Edit:** change the file. **Remove:** delete it, or add `draft: true` to hide it.
- **Order:** projects and jobs sort by `order`, lowest first. Everything else is newest first. A video can also have an `order`; those without one go to the front.
- **Homepage:** shows projects and jobs with `featured: true`, and the three newest blog posts.
- **Project picture:** a project shows its `video`, or its `image` if it has no video.
- **Bio, subtitle and link preview picture:** `src/content/pages/home.md`.
- **Email, social links, contact text and the handwritten note:** `src/content/pages/contact.md`. These show on every page.
- **Page headings and intros:** the other files in `src/content/pages`.
- **Project story:** write it as a blog post, then link to it from the project's text, as `splinter.md` does.
- **Nav links:** `src/data/site.ts`. **Colours:** `src/styles/global.css`.
- **Posts page:** it and its nav link appear once a tweet or video is published.

Run `npm run dev` to preview. Pushing to `main` publishes the site. If a field is
missing or misspelled, the build fails with the file and field name, and the live
site stays as it was. Wrap a value in "double quotes" if it contains a colon.
