import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground p-6 text-center">
      <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2">Page not found</h2>
      <p className="text-muted mb-6">That page is not here. It may have moved, or the link may be wrong.</p>
      <Link
        href="/"
        className="px-6 py-2.5 rounded-lg bg-primary text-background font-semibold hover:opacity-90 transition-opacity"
      >
        Back to the home page
      </Link>
    </div>
  );
}
