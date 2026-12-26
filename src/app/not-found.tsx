import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="bg-grid grid min-h-[100svh] place-items-center px-6 text-center">
      <div>
        <p className="t-label text-teal">404</p>
        <h1 className="t-h2 mt-4">This page wandered off.</h1>
        <Link href="/" className="mt-10 inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-teal-hi">Back to home</Link>
      </div>
    </main>
  );
}
