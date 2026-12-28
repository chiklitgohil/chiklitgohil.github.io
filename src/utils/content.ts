import { getCollection } from "astro:content";

const isPublished = ({ data }: { data: { draft: boolean } }) => !data.draft;
const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;
const newestFirst = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.valueOf() - a.data.date.valueOf();

export const getProjects = async () => (await getCollection("projects", isPublished)).sort(byOrder);
export const getWork = async () => (await getCollection("work", isPublished)).sort(byOrder);
export const getTweets = async () => (await getCollection("tweets", isPublished)).sort(newestFirst);
export const getVideos = async () => 
  (await getCollection("videos", isPublished)).sort((a, b) => byOrder(a, b) || newestFirst(a, b));

/** The Posts page and its nav link only exist once there is something on it. */
export const hasPosts = async () => (await getTweets()).length + (await getVideos()).length > 0;
