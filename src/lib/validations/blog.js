import { z } from "zod";

const tagSchema = z
  .string()
  .trim()
  .min(1, { error: "Tags cannot be empty." })
  .max(30, { error: "Each tag must be at most 30 characters long." });

const tagListSchema = z
  .array(tagSchema)
  .max(10, { error: "You can add at most 10 tags." });

const normalizeTags = (tags) => [
  ...new Set(tags.map((tag) => tag.toLowerCase())),
];

const titleSchema = z
  .string()
  .trim()
  .min(3, { error: "Title must be at least 3 characters long." })
  .max(200, { error: "Title must be at most 200 characters long." });

const bodySchema = z
  .string()
  .trim()
  .min(1, { error: "Body is required." })
  .max(10000, { error: "Body must be at most 10000 characters long." });

export const createBlogSchema = z.object({
  title: titleSchema,
  body: bodySchema,
  tags: tagListSchema.optional().default([]).transform(normalizeTags),
});

export const updateBlogSchema = z.object({
  title: titleSchema.optional(),
  body: bodySchema.optional(),
  tags: tagListSchema.transform(normalizeTags).optional(),
});

export const updateBlogLikeSchema = z.object({
  is_liked: z.boolean({ error: "is_liked must be a boolean." }),
});

export const addBlogCommentSchema = z.object({
  comment_body: z
    .string()
    .trim()
    .min(1, { error: "Comment is required." })
    .max(1000, { error: "Comment must be at most 1000 characters long." }),
});

const splitTags = (value) =>
  value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

export const blogFormSchema = z.object({
  title: titleSchema,
  body: bodySchema,
  tags: z.string().transform(splitTags).pipe(tagListSchema.transform(normalizeTags)),
});
