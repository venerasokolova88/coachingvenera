import { queryOptions } from "@tanstack/react-query";

import { getPost, listPosts } from "./blog.functions";
import type { Lang } from "./i18n";

export const postsQuery = (lang: Lang) =>
  queryOptions({ queryKey: ["blog", "list", lang], queryFn: () => listPosts({ data: { lang } }) });

export const postQuery = (lang: Lang, slug: string) =>
  queryOptions({ queryKey: ["blog", "post", lang, slug], queryFn: () => getPost({ data: { lang, slug } }) });
