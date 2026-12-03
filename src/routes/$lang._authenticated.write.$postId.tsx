import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { AuthorArea } from "@/components/site/AuthorArea";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { hasLanguage, slugify, type PostTexts } from "@/lib/blog";
import { asLang, getDict, LANGS, type Lang } from "@/lib/i18n";

export const Route = createFileRoute("/$lang/_authenticated/write/$postId")({
  head: ({ params }) => {
    const d = getDict(params.lang);
    return { meta: [{ title: `${d.write.editorEdit} — ${d.siteName}` }, { name: "robots", content: "noindex" }] };
  },
  component: EditorPage,
});

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMPTY: PostTexts = { title_bg: "", title_en: "", excerpt_bg: "", excerpt_en: "", body_bg: "", body_en: "" };

type Existing = PostTexts & { id: string; published: boolean };

function EditorPage() {
  const params = Route.useParams();
  const lang = asLang(params.lang);
  return (
    <AuthorArea lang={lang}>
      <Link
        to="/$lang/write"
        params={{ lang }}
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {getDict(lang).write.backToList}
      </Link>
      {params.postId === "new" ? <EditorForm lang={lang} existing={null} /> : <LoadPost lang={lang} id={params.postId} />}
    </AuthorArea>
  );
}

function LoadPost({ lang, id }: { lang: Lang; id: string }) {
  const w = getDict(lang).write;
  const valid = UUID.test(id);
  const post = useQuery({
    queryKey: ["write", "post", id],
    enabled: valid,
    queryFn: async (): Promise<Existing | null> => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("id, published, title_bg, title_en, excerpt_bg, excerpt_en, body_bg, body_en")
        .eq("id", id)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  if (!valid || post.data === null) return <p className="mt-8 text-muted-foreground">{w.notFound}</p>;
  if (post.isPending) return <p className="mt-8 text-muted-foreground">{w.loading}</p>;
  if (post.isError) {
    return (
      <p role="alert" className="mt-8 text-destructive">
        {w.loadError}
      </p>
    );
  }
  return <EditorForm key={post.data.id} lang={lang} existing={post.data} />;
}

function EditorForm({ lang, existing }: { lang: Lang; existing: Existing | null }) {
  const w = getDict(lang).write;
  const navigate = Route.useNavigate();
  const queryClient = useQueryClient();
  const [texts, setTexts] = useState<PostTexts>(existing ?? EMPTY);
  const [problem, setProblem] = useState("");
  const isPublished = existing?.published ?? false;

  const set = (key: keyof PostTexts, value: string) => setTexts((t) => ({ ...t, [key]: value }));

  async function done(message: string) {
    await queryClient.invalidateQueries({ queryKey: ["blog"] });
    await queryClient.invalidateQueries({ queryKey: ["write"] });
    toast.success(message);
    await navigate({ to: "/$lang/write", params: { lang } });
  }

  const save = useMutation({
    mutationFn: async (publish: boolean) => {
      const clean: PostTexts = {
        title_bg: texts.title_bg.trim(),
        title_en: texts.title_en.trim(),
        excerpt_bg: texts.excerpt_bg.trim(),
        excerpt_en: texts.excerpt_en.trim(),
        body_bg: texts.body_bg.trim(),
        body_en: texts.body_en.trim(),
      };
      if (existing) {
        const { error } = await supabase
          .from("blog_posts")
          .update({ ...clean, published: publish })
          .eq("id", existing.id);
        if (error) throw error;
        return publish;
      }
      const base = slugify(clean.title_en || clean.title_bg) || "post";
      const first = await supabase.from("blog_posts").insert({ ...clean, published: publish, slug: base });
      if (first.error?.code === "23505") {
        // Another post already uses this address name: add a short suffix.
        const retry = await supabase
          .from("blog_posts")
          .insert({ ...clean, published: publish, slug: `${base}-${Date.now().toString(36)}` });
        if (retry.error) throw retry.error;
      } else if (first.error) {
        throw first.error;
      }
      return publish;
    },
    onSuccess: (publish) => done(publish ? (isPublished ? w.saved : w.publishedToast) : w.saved),
    onError: () => setProblem(w.saveError),
  });

  const remove = useMutation({
    mutationFn: async () => {
      if (!existing) return;
      const { error } = await supabase.from("blog_posts").delete().eq("id", existing.id);
      if (error) throw error;
    },
    onSuccess: () => done(w.deletedToast),
    onError: () => setProblem(w.saveError),
  });

  function submit(publish: boolean) {
    setProblem("");
    if (texts.title_bg.trim() === "" && texts.title_en.trim() === "") {
      setProblem(w.needTitle);
      return;
    }
    if (publish && !LANGS.some((l) => hasLanguage(texts, l))) {
      setProblem(w.needContent);
      return;
    }
    save.mutate(publish);
  }

  const busy = save.isPending || remove.isPending;

  return (
    <form
      className="mt-6 max-w-3xl"
      onSubmit={(e) => {
        e.preventDefault();
        submit(isPublished);
      }}
    >
      <h1 className="text-3xl font-normal text-foreground sm:text-4xl">{existing ? w.editorEdit : w.editorNew}</h1>
      <p className="mt-3 text-muted-foreground">{w.languageHint}</p>

      <Tabs defaultValue={lang} className="mt-8">
        <TabsList>
          <TabsTrigger value="bg">{w.tabBg}</TabsTrigger>
          <TabsTrigger value="en">{w.tabEn}</TabsTrigger>
        </TabsList>
        {LANGS.map((l) => (
          <TabsContent key={l} value={l} className="mt-6 grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor={`title-${l}`}>{w.fieldTitle}</Label>
              <Input
                id={`title-${l}`}
                value={texts[`title_${l}`]}
                maxLength={200}
                onChange={(e) => set(`title_${l}`, e.target.value)}
                className="h-11 bg-card text-base"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor={`excerpt-${l}`}>{w.fieldExcerpt}</Label>
              <Textarea
                id={`excerpt-${l}`}
                rows={3}
                maxLength={400}
                value={texts[`excerpt_${l}`]}
                onChange={(e) => set(`excerpt_${l}`, e.target.value)}
                className="bg-card text-base"
              />
              <p className="text-sm text-muted-foreground">{w.excerptHint}</p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor={`body-${l}`}>{w.fieldBody}</Label>
              <Textarea
                id={`body-${l}`}
                rows={18}
                value={texts[`body_${l}`]}
                onChange={(e) => set(`body_${l}`, e.target.value)}
                className="bg-card text-base leading-relaxed"
              />
              <p className="text-sm text-muted-foreground">{w.bodyHint}</p>
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {problem && (
        <p role="alert" className="mt-6 text-sm text-destructive">
          {problem}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:flex-wrap sm:items-center">
        {isPublished ? (
          <>
            <Button type="submit" variant="hero" size="lg" disabled={busy}>
              {w.saveChanges}
            </Button>
            <Button type="button" variant="outline" size="lg" disabled={busy} onClick={() => submit(false)}>
              {w.unpublish}
            </Button>
          </>
        ) : (
          <>
            <Button type="button" variant="hero" size="lg" disabled={busy} onClick={() => submit(true)}>
              {w.publish}
            </Button>
            <Button type="submit" variant="outline" size="lg" disabled={busy}>
              {w.saveDraft}
            </Button>
          </>
        )}
        {existing && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button type="button" variant="ghost" size="lg" disabled={busy} className="text-destructive sm:ml-auto">
                <Trash2 aria-hidden="true" />
                {w.delete}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{w.deleteTitle}</AlertDialogTitle>
                <AlertDialogDescription>{w.deleteText}</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{w.cancel}</AlertDialogCancel>
                <AlertDialogAction onClick={() => remove.mutate()}>{w.delete}</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </div>
    </form>
  );
}
