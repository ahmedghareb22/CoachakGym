import Link from 'next/link';
import '@/styles/globals.css';

export default function RootNotFound() {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0b] px-4 text-center text-[#f5f5f4] antialiased">
        <p className="font-mono text-xs font-bold tracking-widest uppercase text-[#c6ff3d]">
          HTTP 404
        </p>
        <h1 className="mt-3 text-4xl font-extrabold uppercase tracking-tight sm:text-6xl">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#a1a1aa]">
          The page you requested does not exist. Choose your preferred language to return to Coachak.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/en"
            className="inline-flex h-11 items-center justify-center rounded-md bg-[#c6ff3d] px-6 text-sm font-semibold text-[#0a0a0b] transition-opacity hover:opacity-90"
          >
            Coachak (EN)
          </Link>
          <Link
            href="/ar"
            className="inline-flex h-11 items-center justify-center rounded-md border border-white/20 px-6 text-sm font-semibold text-[#f5f5f4] transition-colors hover:bg-white/10"
          >
            كوتشاك (عربي)
          </Link>
        </div>
      </body>
    </html>
  );
}
