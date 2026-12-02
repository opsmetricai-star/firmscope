export function OneMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 tracking-tight ${className}`}>
      <svg width="1.35em" height="1em" viewBox="0 0 38 28" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden>
        <path d="M3 18c0-12 10-12 10-2s10 12 10 0M15 12c0-12 12-12 12-2s8 10 8 0M8 14h22" />
      </svg>
      <span><b>Firmscope</b>One</span>
    </span>
  );
}

const menu: [string, boolean][] = [["Home", false], ["Accounts", false], ["Contacts", false], ["Sources", false], ["Lists", false], ["AI briefs", false], ["Billing", false], ["Settings", false]];

export function ProductMock() {
  return (
    <figure className="mt-16 overflow-hidden rounded-xl border border-line bg-white text-[8px] shadow-[0_24px_60px_-20px_rgb(0_0_0/0.25)] sm:text-sm" aria-label="Illustration of the Firmscope workspace">
      <div className="flex items-center gap-1.5 border-b border-line bg-neutral-50 px-2.5 py-2">
        {["bg-red-500", "bg-amber-400", "bg-green-500"].map((c) => <i key={c} className={`size-2 rounded-full sm:size-3 ${c}`} />)}
        <span className="ml-3 flex-1 rounded border border-line bg-white px-2 text-neutral-400">app.firmscope / workspace</span>
      </div>
      <div className="flex min-h-80 sm:min-h-[30rem]">
        <div className="w-[28%] max-w-56 border-r border-line bg-neutral-50 p-2 sm:p-4">
          <OneMark className="text-[1.25em]" />
          <p className="mt-3 rounded border border-line bg-white px-2 py-1 text-neutral-400">⌕ Find</p>
          <p className="mt-3 font-mono text-[0.8em] uppercase text-neutral-400">Your workspace</p>
          <ul className="mt-1 space-y-1">
            {menu.map(([m], i) => <li key={m} className={`flex items-center gap-2 rounded px-2 py-1 ${i ? "text-neutral-600" : "bg-neutral-200 font-medium"}`}><i className="size-2 rounded-sm border border-neutral-500" />{m}</li>)}
          </ul>
        </div>
        <div className="flex-1 p-3 sm:p-8">
          <p className="ml-auto w-fit rounded-lg bg-neutral-100 px-3 py-2">Brief me on this account</p>
          <div className="mt-6 rounded-lg border border-line p-3">
            <p className="flex justify-between gap-2"><span><b className="text-brand">✦ Running</b> account, contacts</span><span className="font-mono text-brand">THINKING</span></p>
            <p className="mt-1 text-muted">✓ Reading the records in your workspace to draft talking points, gaps and next steps.</p>
          </div>
          <div className="mt-4 space-y-2" aria-hidden>{["w-11/12", "w-4/5", "w-2/3"].map((w) => <p key={w} className={`h-2 animate-pulse rounded bg-neutral-100 ${w}`} />)}</div>
        </div>
      </div>
    </figure>
  );
}

// Isometric board: points are given on a unit square and projected.
const iso = (u: number, v: number): [number, number] => [400 + (u - v) * 340, 40 + (u + v) * 170];
const nodes: [number, number][] = [[.18, .2], [.5, .14], [.82, .22], [.15, .52], [.35, .35], [.68, .36], [.86, .55], [.22, .82], [.5, .86], [.8, .82], [.38, .66], [.66, .64]];
const sources = [.2, .45, .7];

export function NetworkArt() {
  const board = [iso(0, 0), iso(1, 0), iso(1, 1), iso(0, 1)].join(" ");
  const [cx, cy] = iso(.5, .5);
  return (
    <svg viewBox="0 0 800 420" className="mx-auto w-full max-w-4xl" role="img" aria-label="Data sources feeding one account graph">
      <polygon points={board} fill="#0e0f12" transform="translate(0 16)" />
      <polygon points={board} fill="#212228" stroke="#e5e5e5" strokeOpacity=".7" strokeWidth="1.5" strokeLinejoin="round" />
      {nodes.map(([u, v], i) => {
        const [x, y] = iso(u, v), [nx, ny] = iso(...nodes[(i + 4) % nodes.length]);
        return (
          <g key={i} stroke="#8b8d97" fill="none">
            <path d={`M${cx} ${cy}L${x} ${y}L${nx} ${ny}`} strokeDasharray="3 5" strokeOpacity=".55" />
            <ellipse cx={x} cy={y} rx="9" ry="5.5" fill="#18191d" stroke="#fff" />
            <ellipse cx={x} cy={y} rx="3" ry="2" fill="#34d27f" stroke="none" />
          </g>
        );
      })}
      {sources.flatMap((t) => [[0, t, -.14], [1, t, .14]].map(([side, at, off]) => {
        const edge = side ? iso(1, at) : iso(at, 1);
        const out = side ? iso(1 + Math.abs(off), at) : iso(at, 1 + Math.abs(off));
        return (
          <g key={`${side}-${at}`}>
            <path d={`M${edge}L${out}`} stroke="#34d27f" strokeDasharray="3 6" strokeWidth="2" className="flow" />
            <rect x={edge[0] - 4} y={edge[1] - 4} width="8" height="8" fill="#18191d" stroke="#fff" />
            <ellipse cx={out[0]} cy={out[1]} rx="24" ry="15" fill="#18191d" stroke="#fff" />
            <ellipse cx={out[0]} cy={out[1]} rx="9" ry="5" fill="#34d27f" />
          </g>
        );
      }))}
      <ellipse cx={cx} cy={cy + 8} rx="62" ry="36" fill="#0b6b3a" />
      <ellipse cx={cx} cy={cy} rx="62" ry="36" fill="#0f8a4b" stroke="#fff" />
      <text x={cx} y={cy + 6} textAnchor="middle" fill="#fff" fontSize="17" fontWeight="600">firmscope</text>
    </svg>
  );
}
