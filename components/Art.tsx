const menu = ["Home", "Accounts", "Contacts", "Sources", "Lists", "AI briefs", "Billing", "Settings"];

export function ProductMock() {
  return (
    <figure className="mt-16 overflow-hidden rounded-xl border border-line bg-white text-[10px] shadow-2xl shadow-black/10 sm:text-sm" aria-label="Illustration of the Firmscope workspace">
      <div className="flex items-center gap-1.5 border-b border-line bg-neutral-50 p-2.5">
        {["bg-red-400", "bg-amber-400", "bg-green-500"].map((c) => <i key={c} className={`size-2.5 rounded-full ${c}`} />)}
        <span className="ml-3 flex-1 rounded border border-line bg-white px-2 text-neutral-400">firmscope / workspace</span>
      </div>
      <div className="flex min-h-80">
        <ul className="w-1/4 space-y-2 border-r border-line bg-neutral-50 p-3">
          <li className="pb-1 font-bold">FirmscopeOne</li>
          {menu.map((m, i) => <li key={m} className={`rounded px-2 py-1 ${i ? "" : "bg-neutral-200"}`}>{m}</li>)}
        </ul>
        <div className="flex-1 p-4">
          <p className="ml-auto w-fit rounded-lg bg-neutral-100 px-3 py-2">Brief me on this account</p>
          <div className="mt-6 rounded-lg border border-line p-3">
            <p><b className="text-brand">✦ Running</b> reading account and contacts</p>
            <p className="mt-1 text-muted">✓ Writing a brief from the records in your workspace.</p>
          </div>
        </div>
      </div>
    </figure>
  );
}

const inner = [[400, 60], [250, 140], [550, 140], [330, 160], [470, 165], [400, 230], [160, 200], [640, 200], [300, 255], [500, 258], [400, 320]];
const outer = [[90, 230], [150, 270], [215, 312], [710, 230], [650, 270], [585, 312]];

export function NetworkArt() {
  return (
    <svg viewBox="0 0 800 400" className="mx-auto w-full max-w-4xl" role="img" aria-label="Data sources connected into one account graph">
      <path d="M400 20L740 200 420 370Q400 380 380 370L60 200Z" fill="#202127" stroke="#fff" strokeOpacity=".6" />
      {inner.map(([x, y]) => <path key={`l${x}-${y}`} d={`M400 180L${x} ${y}`} stroke="#7a7c86" strokeDasharray="4 5" />)}
      {inner.map(([x, y]) => <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="9" ry="6" fill="#18191d" stroke="#fff" />)}
      {outer.map(([x, y]) => (
        <g key={x}><ellipse cx={x} cy={y} rx="27" ry="17" fill="#18191d" stroke="#fff" /><circle cx={x} cy={y} r="6" fill="#34d27f" className="animate-pulse" /></g>
      ))}
      <ellipse cx="400" cy="180" rx="46" ry="28" fill="var(--color-brand)" />
    </svg>
  );
}
