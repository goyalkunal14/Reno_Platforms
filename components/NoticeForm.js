import { useState } from "react";
import { useRouter } from "next/router";

const CATEGORIES = ["EXAM", "EVENT", "GENERAL"];
const PRIORITIES = ["NORMAL", "URGENT"];

function toDateInputValue(value) {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
}

export default function NoticeForm({ initialNotice }) {
  const router = useRouter();
  const isEditing = Boolean(initialNotice);

  const [form, setForm] = useState({
    title: initialNotice?.title || "",
    body: initialNotice?.body || "",
    category: initialNotice?.category || "GENERAL",
    priority: initialNotice?.priority || "NORMAL",
    publishDate:
      toDateInputValue(initialNotice?.publishDate) || toDateInputValue(new Date()),
    image: initialNotice?.image || "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function clientErrors() {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required.";
    if (!form.body.trim()) e.body = "Body is required.";
    if (!form.publishDate || isNaN(new Date(form.publishDate).getTime())) {
      e.publishDate = "Publish date must be a valid date.";
    }
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const clientSideErrors = clientErrors();
    setErrors(clientSideErrors);
    if (Object.keys(clientSideErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError("");

    const url = isEditing ? `/api/notices/${initialNotice.id}` : "/api/notices";
    const method = isEditing ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        if (payload.errors) {
          setErrors(payload.errors);
        } else {
          setSubmitError(payload.error || "Something went wrong. Please try again.");
        }
        setSubmitting(false);
        return;
      }

      router.push("/");
    } catch (err) {
      setSubmitError("Network error. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">{isEditing ? "Update notice" : "New notice details"}</h2>
        <p className="mt-2 text-sm text-slate-600">
          Add a title, body, and publish date. Choose whether this notice is urgent and which category it belongs to.
        </p>
      </div>

      <div className="grid gap-6">
        <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
          <label className="mb-2 block text-sm font-medium text-slate-700">Title</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            placeholder="Mid-semester exam schedule released"
          />
          {errors.title ? <p className="mt-2 text-sm text-rose-600">{errors.title}</p> : null}
        </div>

        <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
          <label className="mb-2 block text-sm font-medium text-slate-700">Body</label>
          <textarea
            value={form.body}
            onChange={(e) => update("body", e.target.value)}
            rows={6}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            placeholder="Provide the full announcement details."
          />
          {errors.body ? <p className="mt-2 text-sm text-rose-600">{errors.body}</p> : null}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
          <label className="mb-2 block text-sm font-medium text-slate-700">Category</label>
          <select
            value={form.category}
            onChange={(e) => update("category", e.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c.charAt(0) + c.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
          <label className="mb-2 block text-sm font-medium text-slate-700">Priority</label>
          <select
            value={form.priority}
            onChange={(e) => update("priority", e.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p.charAt(0) + p.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
          <label className="mb-2 block text-sm font-medium text-slate-700">Publish date</label>
          <input
            type="date"
            value={form.publishDate}
            onChange={(e) => update("publishDate", e.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
          {errors.publishDate ? <p className="mt-2 text-sm text-rose-600">{errors.publishDate}</p> : null}
        </div>

        <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Image URL <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            type="text"
            value={form.image}
            onChange={(e) => update("image", e.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            placeholder="https://example.com/photo.jpg"
          />
        </div>
      </div>

      {submitError ? (
        <div className="rounded-[1.75rem] border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {submitError}
        </div>
      ) : null}

      <div className="flex flex-col gap-3 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            {isEditing ? "Ready to update" : "Create your notice"}
          </p>
          <p className="text-sm text-slate-500">You can always edit it later.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
          >
            {submitting ? "Saving…" : isEditing ? "Save changes" : "Create notice"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/")}
            className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}
