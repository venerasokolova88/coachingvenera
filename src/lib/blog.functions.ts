import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { fetchPublishedPost, fetchPublishedPosts } from "./blog.server";

const langSchema = z.enum(["bg", "en"]);

export const listPosts = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ lang: langSchema }).parse(d))
  .handler(async ({ data }) => fetchPublishedPosts(data.lang));

export const getPost = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ lang: langSchema, slug: z.string().min(1).max(120) }).parse(d))
  .handler(async ({ data }) => fetchPublishedPost(data.lang, data.slug));
