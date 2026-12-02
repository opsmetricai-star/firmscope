export default function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-2xl font-semibold tracking-tight">
      <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden>
        <rect width="44" height="44" rx="7" fill="var(--color-brand)" />
        <circle cx="19" cy="19" r="9" fill="none" stroke="#fff" strokeWidth="3.5" />
        <path d="M26 26l8 8M15 19h8M19 15v8" stroke="#fff" strokeWidth="3.5" />
      </svg>
      firmscope
    </span>
  );
}
