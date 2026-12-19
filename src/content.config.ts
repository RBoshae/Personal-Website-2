import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
    loader: glob({ base: "./src/content/blog", pattern: "*.md" }),
    schema: z.object({
        title: z.string().trim().min(1),
        description: z.string().trim().min(1),
        date: z.coerce.date(),
        topic: z.string().trim().min(1),
        archived: z.boolean().default(false),
        legacyPath: z.string().regex(/^\d{4}-\d{2}-\d{2}-[\w -]+$/).optional(),
    }),
});

export const collections = { blog };
