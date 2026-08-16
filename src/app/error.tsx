"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground p-6 text-center">
      <h2 className="text-2xl font-bold text-primary mb-4">حدث خطأ غير متوقع!</h2>
      <p className="text-muted mb-6">نعتذر عن هذا الخطأ، يمكنك محاولة إعادة التحميل.</p>
      <button
        onClick={() => reset()}
        className="px-6 py-2.5 rounded-lg bg-primary text-background font-semibold hover:opacity-90 transition-opacity"
      >
        إعادة المحاولة
      </button>
    </div>
  );
}
