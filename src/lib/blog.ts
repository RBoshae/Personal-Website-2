import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

export async function getPosts(): Promise<Post[]> {
    const posts = await getCollection("blog");
    return posts.sort((a, b) =>
        b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id)
    );
}

export const formatDate = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
});
