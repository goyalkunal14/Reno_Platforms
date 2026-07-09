import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import NoticeCard from "../components/NoticeCard";

export default function Home() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadNotices() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/notices");
      if (!res.ok) throw new Error("Failed to load notices.");
      const data = await res.json();
      setNotices(data);
    } catch (err) {
      setError("Could not load notices. Please refresh the page.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNotices();
  }, []);

  const urgentCount = useMemo(
    () => notices.filter((notice) => notice.priority === "URGENT").length,
    [notices]
  );

  async function handleDelete(id) {
    const res = await fetch(`/api/notices/${id}`, { method: "DELETE" });
    if (res.ok) {
      setNotices((prev) => prev.filter((n) => n.id !== id));
    }
  }

  return (
    <div className="min-h-screen">
      <header className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-r from-slate-900 via-indigo-700 to-sky-600 text-white">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.24),transparent_35%)]" />
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="relative rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/10 backdrop-blur-sm sm:p-12">
            <div className="max-w-3xl">
              <p className="mb-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-sm font-semibold uppercase tracking-wide text-slate-100/80">
                Campus updates made simple
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Notice board for every event, exam, and announcement.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-200/90">
                Post announcements, highlight urgent reminders, and keep your community informed with a clean, responsive notice board built on Next.js and Prisma.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/notices/new"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-slate-950/10 transition hover:bg-slate-100"
                >
                  + Add a notice
                </Link>
                <Link
                  href="#notices"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Browse notices
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main id="notices" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {loading ? (
          <div className="rounded-3xl border border-slate-200/80 bg-white/80 p-10 text-center shadow-sm">
            <p className="text-sm text-slate-700">Loading notices…</p>
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center shadow-sm">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        ) : notices.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white/80 p-12 text-center shadow-sm">
            <p className="text-xl font-semibold text-slate-900">No notices yet.</p>
            <p className="mt-3 text-sm text-slate-600">Add a notice to keep students and faculty updated.</p>
            <Link
              href="/notices/new"
              className="mt-6 inline-flex rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Create the first notice
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] border border-slate-200/70 bg-white p-6 shadow-sm">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Total notices</p>
                <p className="mt-4 text-4xl font-semibold text-slate-900">{notices.length}</p>
                <p className="mt-2 text-sm text-slate-500">Fresh updates at a glance.</p>
              </div>
              <div className="rounded-[1.75rem] border border-slate-200/70 bg-white p-6 shadow-sm">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Urgent</p>
                <p className="mt-4 text-4xl font-semibold text-slate-900">{urgentCount}</p>
                <p className="mt-2 text-sm text-slate-500">Priority notices appear first.</p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {notices.map((notice) => (
                <NoticeCard key={notice.id} notice={notice} onDelete={handleDelete} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
