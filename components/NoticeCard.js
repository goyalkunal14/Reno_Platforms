import { useState } from "react";
import Link from "next/link";

const CATEGORY_STYLES = {
  EXAM: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  EVENT: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  GENERAL: "bg-slate-100 text-slate-700 ring-slate-200",
};

const CATEGORY_ICONS = {
  EXAM: "🎓",
  EVENT: "🎉",
  GENERAL: "📌",
};

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function NoticeCard({ notice, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    try {
      await onDelete(notice.id);
    } finally {
      setDeleting(false);
      setConfirming(false);
    }
  }

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      {notice.image ? (
        <div className="relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={notice.image}
            alt={notice.title}
            className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/70 to-transparent" />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center gap-2">
          {notice.priority === "URGENT" ? (
            <span className="inline-flex items-center rounded-full bg-red-600 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-sm">
              Urgent
            </span>
          ) : null}
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
              CATEGORY_STYLES[notice.category] || CATEGORY_STYLES.GENERAL
            }`}
          >
            <span>{CATEGORY_ICONS[notice.category] || "📝"}</span>
            {notice.category}
          </span>
          <span className="ml-auto text-xs uppercase tracking-[0.18em] text-slate-400">
            {formatDate(notice.publishDate)}
          </span>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-slate-900">{notice.title}</h3>
          <p className="text-sm leading-6 text-slate-600 whitespace-pre-wrap">{notice.body}</p>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
          <Link
            href={`/notices/${notice.id}/edit`}
            className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
          >
            Edit
          </Link>

          {!confirming ? (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="text-sm font-semibold text-rose-600 transition hover:text-rose-800"
            >
              Delete
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-slate-500">Really delete?</span>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="rounded-full bg-rose-600 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:opacity-50"
              >
                {deleting ? "Deleting…" : "Yes"}
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                disabled={deleting}
                className="text-sm text-slate-500 transition hover:text-slate-700"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
