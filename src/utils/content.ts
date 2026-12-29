import { getCollection, getEntry } from "astro:content";
import { parseTweet } from "./links";

const isPublished = ({ data }: { data: { draft: boolean } }) => !data.draft;
const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;
const newestFirst = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.valueOf() - a.data.date.valueOf();

export const getPosts = async () => (await getCollection("blog", isPublished)).sort(newestFirst);
export const getProjects = async () => (await getCollection("projects", isPublished)).sort(byOrder);
export const getWork = async () => (await getCollection("work", isPublished)).sort(byOrder);
/** Newest first. Tweet IDs count up over time, so they also order tweets from the same day. */
export const getTweets = async () =>
  (await getCollection("tweets", isPublished)).sort((a, b) =>
    BigInt(parseTweet(b.data.url)!.id) > BigInt(parseTweet(a.data.url)!.id) ? 1 : -1,
  );
export const getVideos = async () => 
  (await getCollection("videos", isPublished)).sort((a, b) => byOrder(a, b) || newestFirst(a, b));

/** The Posts page and its nav link only exist once there is something on it. */
export const hasPosts = async () => (await getTweets()).length + (await getVideos()).length > 0;

export const getHome = async () => (await getEntry("homePage", "home"))!;
export const getContact = async () => (await getEntry("contactPage", "contact"))!;
