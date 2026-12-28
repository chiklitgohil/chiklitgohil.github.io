import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { parseTweet, youtubeId } from "./utils/links";

// strictObject: a misspelled field name fails the build instead of being ignored.

const draft = z.boolean().default(false);
const youtubeLink = z.string().refine((link) => youtubeId(link), {
  error: "This is not a YouTube video link. Example: https://www.youtube.com/watch?v=Ok10ytM7dyk",
});
const tweetLink = z.string().refine((link) => parseTweet(link), {
  error: "This is not a tweet link. Example: https://x.com/chiklitgohil/status/1234567890",
});
const listItem = z.string({
  error: 'Each item must be text. If the line contains a colon, wrap it in "double quotes".',
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.date(),
      draft,
      tags: z.array(z.string()).default([]),
      /** Preview image used when the post is shared (Open Graph / X cards). */
      cover: image().optional(),
    }),
});

/** The Markdown body is the description on the card. */
const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: z.strictObject({
    name: z.string(),
    role: z.string(),
    /** Position in the list, lowest first. */
    order: z.number(),
    /** Also show on the homepage. */
    featured: z.boolean().default(false),
    technologies: z.array(listItem).default([]),
    website: z.url().optional(),
    github: z.url().optional(),
    video: youtubeLink.optional(),
    draft,
  }),
});

/** The Markdown body is the summary on the card. */
const work = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/work" }),
  schema: z.strictObject({
    title: z.string(),
    type: z.string(),
    location: z.string(),
    period: z.string(),
    /** Position in the list, lowest first. */
    order: z.number(),
    /** Also show on the homepage. */
    featured: z.boolean().default(false),
    technologies: z.array(listItem).default([]),
    /** Bullets under "Detailed experience". */
    details: z.array(listItem).default([]),
    draft,
  }),
});

/** The Markdown body is the tweet's text, shown until X's embed loads. */
const tweets = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/posts/twitter" }),
  schema: z.strictObject({ url: tweetLink, date: z.date(), draft }),
});

/** The Markdown body is an optional note under the video. */
const videos = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/posts/youtube" }),
  schema: z.strictObject({
    title: z.string(),
    url: youtubeLink,
    date: z.date(),
    /** Position in the row, lowest first. Videos without one come first, newest first. */
    order: z.number().default(0),
    draft,
  }),
});

const pageHeader = {
  title: z.string(),
  eyebrow: z.string(),
  /** Shown in search results and link previews. */
  seoDescription: z.string().optional(),
};

/** Headings, with the Markdown body as the intro text. */
const pages = defineCollection({
  loader: glob({ pattern: "{projects,work,blog,contact}.md", base: "./src/content/pages" }),
  schema: z.strictObject(pageHeader),
});

const homeSection = z.strictObject({
  title: z.string(),
  eyebrow: z.string(),
  description: z.string(),
  linkLabel: z.string(),
});

const homePage = defineCollection({
  loader: glob({ pattern: "home.md", base: "./src/content/pages" }),
  schema: z.strictObject({ projects: homeSection, work: homeSection }),
});

const postsSection = z.strictObject({ title: z.string(), linkLabel: z.string() });

const postsPage = defineCollection({
  loader: glob({ pattern: "posts.md", base: "./src/content/pages" }),
  schema: z.strictObject({ ...pageHeader, twitter: postsSection, youtube: postsSection }),
});

export const collections = { blog, projects, work, tweets, videos, pages, homePage, postsPage };
