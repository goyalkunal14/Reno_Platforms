import Link from "next/link";
import NoticeForm from "../../components/NoticeForm";

export default function NewNotice() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-gradient-to-r from-slate-900 via-indigo-700 to-sky-600 text-white">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
          <Link href="/" className="text-sm text-slate-200 transition hover:text-white">
            ← Back to notices
          </Link>
          <div className="mt-4 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-200/75">Create announcement</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Add a new notice
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200/85">
              Fill in the details below to publish a notice. Urgent notices are highlighted and shown first on the board.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-900/5">
          <div className="bg-slate-50 px-6 py-6 sm:px-8">
            <h2 className="text-lg font-semibold text-slate-900">Notice details</h2>
            <p className="mt-1 text-sm text-slate-500">Everything you add here will be shown on the notice board.</p>
          </div>
          <div className="px-6 py-8 sm:px-8">
            <NoticeForm />
          </div>
        </div>
      </main>
    </div>
  );
}
