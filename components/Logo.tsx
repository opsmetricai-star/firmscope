/* eslint-disable @next/next/no-img-element */
export default function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 text-2xl font-semibold tracking-tight">
      {/* A white tile keeps the dark green mark legible on dark backgrounds. */}
      <img src="/logo.png" alt="" width={40} height={40} className={onDark ? "box-content rounded-md bg-white p-1.5" : ""} />
      firmscope
    </span>
  );
}
