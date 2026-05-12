"use client";

import { useEffect, useState, type FormEvent } from "react";
import { SignInButton, useAuth } from "@clerk/nextjs";
import { TypographyH1, TypographyH2, TypographyP } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";

type LinkItem = {
  id: string;
  slug: string;
  target_url: string;
  created_at: string;
  clicks: number;
};

export default function Dashboard() {
  const { isLoaded, isSignedIn } = useAuth();
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [targetUrl, setTargetUrl] = useState("");
  const [slug, setSlug] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const isEditMode = Boolean(editingId);
  const totalClicks = links.reduce((sum, link) => sum + link.clicks, 0);

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;

    async function loadLinks() {
      setStatus("loading");
      setError(null);

      try {
        const response = await fetch("/api/links", { cache: "no-store" });

        if (!response.ok) {
          throw new Error("Unable to load links");
        }

        const data = await response.json();
        setLinks(data.links ?? []);
        setStatus("idle");
      } catch (err) {
        setError("Unable to load your links right now.");
        setStatus("error");
      }
    }

    loadLinks();
  }, [isLoaded, isSignedIn]);

  const resetForm = () => {
    setTargetUrl("");
    setSlug("");
    setEditingId(null);
    setFeedback(null);
  };

  const handleEdit = (link: LinkItem) => {
    setEditingId(link.id);
    setTargetUrl(link.target_url);
    setSlug(link.slug);
    setFeedback(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this link permanently?")) return;

    setStatus("loading");
    setError(null);

    try {
      const response = await fetch("/api/links", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        throw new Error("Unable to delete link");
      }

      setLinks((current) => current.filter((link) => link.id !== id));
      setFeedback("Link deleted successfully.");
      setCopiedLink(null);
      setStatus("idle");
    } catch (err) {
      setError("Unable to delete the link right now.");
      setStatus("error");
    }
  };

  const handleCopy = async (slug: string) => {
    const url = `${window.location.origin}/s/${slug}`;

    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(slug);
      setFeedback(`Copied ${url}`);
      window.setTimeout(() => setCopiedLink(null), 2000);
    } catch (err) {
      setError("Unable to copy the link.");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setError(null);
    setFeedback(null);

    if (!targetUrl.trim()) {
      setError("Please enter a target URL.");
      setStatus("error");
      return;
    }

    const body: Record<string, string> = { target_url: targetUrl.trim() };
    if (slug.trim()) {
      body.slug = slug.trim();
    }
    if (editingId) {
      body.id = editingId;
    }

    try {
      const response = await fetch("/api/links", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to save the link.");
      }

      if (editingId) {
        setLinks((current) =>
          current.map((link) => (link.id === editingId ? data.link : link))
        );
        setFeedback("Link updated successfully.");
      } else {
        setLinks((current) => [data.link, ...current]);
        setFeedback("Short link created successfully.");
      }

      resetForm();
      setStatus("idle");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
      setStatus("error");
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen px-4 py-20">
        <TypographyH1>Dashboard</TypographyH1>
        <TypographyP>Loading your account details…</TypographyP>
      </div>
    );
  }

  if (!isSignedIn) {
    return (
      <div className="min-h-screen px-4 py-20">
        <TypographyH1>Dashboard</TypographyH1>
        <TypographyP className="max-w-2xl text-slate-600 dark:text-slate-400">
          Sign in to see your saved links. Once signed in, your dashboard will show the links associated with your account.
        </TypographyP>
        <div className="mt-6">
          <SignInButton mode="redirect" forceRedirectUrl="/dashboard">
            <Button>Sign in</Button>
          </SignInButton>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-10">
        <div>
          <TypographyH1 className="text-4xl sm:text-5xl">Your links</TypographyH1>
          <TypographyP className="mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
            Create, edit, and delete your short links from one place. Each link also tracks how many times it has been used.
          </TypographyP>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-950/90 p-6 shadow-xl ring-1 ring-white/10">
              <TypographyH2 className="text-sm uppercase tracking-[0.2em] text-slate-400">
                Total links
              </TypographyH2>
              <div className="mt-4 text-4xl font-semibold text-white">{links.length}</div>
              <TypographyP className="mt-2 text-slate-500 dark:text-slate-400">
                All links created under your account.
              </TypographyP>
            </div>

            <div className="rounded-3xl bg-slate-950/90 p-6 shadow-xl ring-1 ring-white/10">
              <TypographyH2 className="text-sm uppercase tracking-[0.2em] text-slate-400">
                Total clicks
              </TypographyH2>
              <div className="mt-4 text-4xl font-semibold text-white">{totalClicks}</div>
              <TypographyP className="mt-2 text-slate-500 dark:text-slate-400">
                The total number of times your short links have been used.
              </TypographyP>
            </div>
          </div>
        </div>

        <section className="rounded-[2rem] border border-slate-800/80 bg-slate-950/95 p-8 shadow-2xl shadow-slate-950/25">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <TypographyH2 className="text-2xl">{isEditMode ? "Edit link" : "Create a new short link"}</TypographyH2>
              <TypographyP className="mt-2 text-slate-600 dark:text-slate-400">
                {isEditMode
                  ? "Update the slug or destination for an existing short URL."
                  : "Add a destination URL and an optional custom slug. If you leave the slug blank, one will be generated automatically."}
              </TypographyP>
            </div>
            {isEditMode && (
              <Button type="button" variant="outline" className="h-11" onClick={resetForm}>
                Cancel edit
              </Button>
            )}
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                <span>Destination URL</span>
                <input
                  type="url"
                  value={targetUrl}
                  onChange={(event) => setTargetUrl(event.target.value)}
                  placeholder="https://example.com/page"
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-400 dark:focus:ring-blue-900"
                />
              </label>

              <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                <span>Custom slug (optional)</span>
                <input
                  type="text"
                  value={slug}
                  onChange={(event) => setSlug(event.target.value)}
                  placeholder="my-link"
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-400 dark:focus:ring-blue-900"
                />
              </label>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" className="h-11 bg-blue-600 text-white hover:bg-blue-700">
                {isEditMode ? "Save changes" : "Create short link"}
              </Button>
              <TypographyP className="text-sm text-slate-500 dark:text-slate-400">
                New users can sign up and start creating links immediately.
              </TypographyP>
            </div>

            {(error || feedback) && (
              <div className="space-y-3 pt-4">
                {error && (
                  <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-700 dark:bg-red-900/20 dark:text-red-200">
                    {error}
                  </div>
                )}
                {feedback && (
                  <div className="rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-700 dark:bg-green-900/20 dark:text-green-200">
                    {feedback}
                  </div>
                )}
              </div>
            )}
          </form>
        </section>

        <section className="space-y-4">
          {status === "loading" && (
            <div className="rounded-3xl border border-slate-200 bg-white px-6 py-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <TypographyH2 className="text-lg">Loading links…</TypographyH2>
            </div>
          )}

          {status === "error" && error && (
            <div className="rounded-3xl border border-red-200 bg-red-50 px-6 py-8 text-red-700 dark:border-red-700 dark:bg-red-900/20">
              <TypographyH2 className="text-lg">Unable to load links</TypographyH2>
              <TypographyP>{error}</TypographyP>
            </div>
          )}

          {status !== "loading" && links.length === 0 && (
            <div className="rounded-3xl border border-slate-200 bg-white px-6 py-10 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <TypographyH2 className="text-xl">No links yet</TypographyH2>
              <TypographyP className="mt-2 text-slate-600 dark:text-slate-400">
                Add a URL above to generate your first short link.
              </TypographyP>
            </div>
          )}

          {links.map((link) => (
            <div
              key={link.id}
              className="rounded-3xl border border-slate-200/70 bg-white/95 px-6 py-6 shadow-xl transition hover:-translate-y-0.5 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900/95"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <div>
                      <TypographyH2 className="text-xl text-slate-950 dark:text-white">{link.slug}</TypographyH2>
                      <a
                        href={`/s/${link.slug}`}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-300"
                      >
                        /s/{link.slug}
                      </a>
                    </div>
                    <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      Clicks: {link.clicks}
                    </span>
                  </div>
                  <TypographyP className="break-all text-slate-700 dark:text-slate-400">
                    {link.target_url}
                  </TypographyP>
                </div>

                <div className="flex flex-col gap-4 sm:items-end">
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    {new Date(link.created_at).toLocaleDateString()}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button type="button" variant="outline" className="h-10" onClick={() => handleCopy(link.slug)}>
                      {copiedLink === link.slug ? "Copied" : "Copy"}
                    </Button>
                    <Button type="button" variant="outline" className="h-10" onClick={() => handleEdit(link)}>
                      Edit
                    </Button>
                    <Button type="button" variant="destructive" className="h-10" onClick={() => handleDelete(link.id)}>
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
