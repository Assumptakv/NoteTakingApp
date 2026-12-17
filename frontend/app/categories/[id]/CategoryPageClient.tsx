"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";

type Note = {
  id: number;
  title: string;
  body: string;
  created_at: string | null;
  tags: string[];
};

type Tag = {
  id: number;
  name: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const categoryThemes: Record<string, {
  banner: string;
  card: string;
  accent: string;
  badge: string;
  icon: string;
}> = {
  business: { banner: "from-blue-700 via-blue-600 to-indigo-700", card: "bg-blue-50 border-blue-200 hover:border-blue-400", accent: "text-blue-700", badge: "bg-blue-100 text-blue-800", icon: "bg-blue-100 text-blue-700" },
  personal: { banner: "from-pink-600 via-rose-500 to-fuchsia-700", card: "bg-pink-50 border-pink-200 hover:border-pink-400", accent: "text-pink-700", badge: "bg-pink-100 text-pink-800", icon: "bg-pink-100 text-pink-700" },
  projects: { banner: "from-violet-700 via-purple-600 to-fuchsia-700", card: "bg-purple-50 border-purple-200 hover:border-purple-400", accent: "text-purple-700", badge: "bg-purple-100 text-purple-800", icon: "bg-purple-100 text-purple-700" },
  school: { banner: "from-green-700 via-emerald-600 to-teal-700", card: "bg-green-50 border-green-200 hover:border-green-400", accent: "text-green-700", badge: "bg-green-100 text-green-800", icon: "bg-green-100 text-green-700" },
  technology: { banner: "from-cyan-700 via-sky-600 to-blue-700", card: "bg-cyan-50 border-cyan-200 hover:border-cyan-400", accent: "text-cyan-700", badge: "bg-cyan-100 text-cyan-800", icon: "bg-cyan-100 text-cyan-700" },
  work: { banner: "from-orange-700 via-amber-600 to-red-600", card: "bg-orange-50 border-orange-200 hover:border-orange-400", accent: "text-orange-700", badge: "bg-orange-100 text-orange-800", icon: "bg-orange-100 text-orange-700" },
};
const cardColors = [
  "bg-blue-50 border-blue-100",
  "bg-purple-50 border-purple-100",
  "bg-pink-50 border-pink-100",
  "bg-amber-50 border-amber-100",
  "bg-emerald-50 border-emerald-100",
  "bg-cyan-50 border-cyan-100",
];

export default function CategoryPageClient({ id }: { id: string }) {
  const router = useRouter();
  const categoryId = id;
  const [category, setCategory] = useState<Tag | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [displayName, setDisplayName] = useState("");

  const theme = categoryThemes[
    (category?.name || "").toLowerCase()
  ] || {
    banner: "from-indigo-800 via-indigo-700 to-purple-800",
    card: "bg-white border-slate-200 hover:border-indigo-300",
    accent: "text-indigo-700",
    badge: "bg-indigo-100 text-indigo-800",
    icon: "bg-indigo-100 text-indigo-700",
  };

  useEffect(() => {
    let mounted = true;

    async function loadCategoryNotes() {
      try {
        setLoading(true);
        setError("");

        const { data, error: sessionError } =
          await supabase.auth.getSession();

        if (sessionError || !data.session) {
          router.replace("/login");
          return;
        }

        if (!mounted) return;

        setDisplayName(
          data.session.user.user_metadata?.username ||
            data.session.user.email?.split("@")[0] ||
            "User"
        );

        const token = data.session.access_token;

        const [notesResponse, tagsResponse] = await Promise.all([
          fetch(`${API_URL}/notes/`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
          fetch(`${API_URL}/tags/`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

        if (
          notesResponse.status === 401 ||
          tagsResponse.status === 401
        ) {
          await supabase.auth.signOut();
          router.replace("/login");
          return;
        }

        const notesData = await notesResponse.json();
        const tagsData = await tagsResponse.json();

        if (!notesResponse.ok) {
          throw new Error(
            notesData.error || "Unable to load your notes."
          );
        }

        if (!tagsResponse.ok) {
          throw new Error(
            tagsData.error || "Unable to load your categories."
          );
        }

        if (!mounted) return;

        const selectedCategory = (tagsData as Tag[]).find(
          (tag) => String(tag.id) === String(categoryId)
        );

        if (!selectedCategory) {
          setCategory(null);
          setNotes([]);
          setError("The selected category could not be found.");
          return;
        }

        setCategory(selectedCategory);

        const categoryNotes = (notesData as Note[]).filter(
          (note) =>
            Array.isArray(note.tags) &&
            note.tags.includes(selectedCategory.name)
        );

        setNotes(categoryNotes);
      } catch (err) {
        if (mounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong while loading this category."
          );
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    if (categoryId) {
      loadCategoryNotes();
    }

    return () => {
      mounted = false;
    };
  }, [categoryId, router]);

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setError(error.message);
      return;
    }

    router.replace("/login");
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 text-slate-800">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 shadow-md backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-700 to-purple-700 text-xl font-extrabold text-white shadow-md">
              N
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Note<span className="text-indigo-600">Space</span>
              </h1>
              <p className="text-xs text-slate-500">
                Your personal workspace
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                {displayName.charAt(0).toUpperCase() || "U"}
              </div>

              <span className="max-w-[180px] truncate text-sm font-medium text-indigo-800">
                {displayName || "User Account"}
              </span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
        <button
          type="button"
          onClick={() => router.push("/dashboard")}
          className={`mb-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold ${theme.accent} shadow-sm transition hover:-translate-y-0.5 hover:shadow-md`}
        >
          <span aria-hidden="true">←</span>
          Back to Dashboard
        </button>

        <div className={`mb-8 rounded-3xl bg-gradient-to-r ${theme.banner} p-7 text-white shadow-xl sm:p-10`}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/80">
            Your collection
          </p>

          <h2 className="text-3xl font-extrabold sm:text-4xl">
            {category ? category.name : "Category Notes"}
          </h2>

          <p className="mt-3 max-w-xl leading-7 text-white/90">
            All your notes organized under this category, in one place.
          </p>

          {!loading && category && (
            <p className="mt-5 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
              {notes.length} {notes.length === 1 ? "note" : "notes"}
            </p>
          )}
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
            <p className="font-medium text-slate-600">
              Loading category notes...
            </p>
          </div>
        ) : !error && notes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-indigo-200 bg-white p-12 text-center shadow-sm">
            <div className="mb-4 text-5xl" aria-hidden="true">
              &#128221;
            </div>

            <h3 className="text-xl font-bold text-slate-800">
              No notes in this category yet
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Notes assigned to {category?.name} will appear here.
              You can create a new note from your dashboard and select
              this category.
            </p>

            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
            >
              Return to Dashboard
            </button>
          </div>
        ) : !error ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map((note, index) => (
              <button
                key={note.id}
                type="button"
                onClick={() => router.push(`/notes/${note.id}`)}
                className={`group flex min-h-[260px] flex-col rounded-3xl border p-7 text-left shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl ${
                  theme.card
                }`}
              >
                <div className="mb-4 flex w-full items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl ${theme.icon} text-xl shadow-sm">
                    &#128221;
                  </div>

                  <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-500">
                    Note #{note.id}
                  </span>
                </div>

                <h3 className="mb-3 line-clamp-2 w-full text-xl font-bold text-slate-900">
                  {note.title}
                </h3>

                <p className="mb-5 line-clamp-4 w-full flex-1 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                  {note.body}
                </p>

                <div className="flex w-full flex-wrap gap-2">
                  {(note.tags || []).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full px-3 py-1 text-xs font-semibold ${theme.badge}"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex w-full items-center justify-between border-t border-slate-200/70 pt-4">
                  <span className="text-xs text-slate-500">
                    {note.created_at
                      ? new Date(note.created_at).toLocaleString()
                      : "Date unavailable"}
                  </span>

                  <span className="text-sm font-bold ${theme.accent} transition group-hover:translate-x-1">
                    View Note →
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : null}
      </section>
    </main>
  );
}





