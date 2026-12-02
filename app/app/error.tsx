"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="card"><p>Something went wrong loading this page.</p><button onClick={reset} className="btn-primary mt-4">Try again</button></div>;
}
