"use client";
import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import { OneMark } from "./Art";

const nav = [["Solutions", "/solutions"], ["Product", "/product"], ["Data", "/data"], ["Resources", "/resources"], ["Pricing", "/pricing"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [banner, setBanner] = useState(true);
  return (
    <>
      {banner && (
        <div className="bg-ink text-white">
          <div className="wrap flex items-center justify-between gap-2 !px-4 py-3.5 sm:!px-6">
            <OneMark className="text-base sm:text-xl" />
            <span className="flex items-center gap-2 sm:gap-3">
              <Link href="/product" className="btn-primary whitespace-nowrap !px-3 !py-2 text-xs sm:text-sm">Explore Firmscope One</Link>
              <button onClick={() => setBanner(false)} aria-label="Dismiss banner" className="text-2xl text-neutral-400">×</button>
            </span>
          </div>
        </div>
      )}
      <header className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="wrap flex h-[90px] items-center justify-between gap-6">
          <Link href="/"><Logo /></Link>
          <nav className="hidden gap-7 lg:flex">{nav.map(([l, h]) => <Link key={h} href={h} className="hover:text-brand">{l}</Link>)}</nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/login" className="px-2 hover:text-brand">Log in</Link>
            <Link href="/contact" className="btn-outline !px-5 !py-2 text-sm">Contact sales</Link>
            <Link href="/signup" className="btn-primary !px-5 !py-2.5 text-sm">Free trial</Link>
          </div>
          <button className="p-2 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
            <svg width="26" height="20" stroke="#3b4a6b" strokeWidth="2"><path d="M1 3h24M1 10h24M1 17h24" /></svg>
          </button>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-md lg:hidden" onClick={() => setOpen(false)}>
          <div className="ml-auto h-full w-[88%] max-w-md overflow-y-auto bg-white" onClick={(e) => { e.stopPropagation(); if ((e.target as HTMLElement).closest("a")) setOpen(false); }}>
            <div className="flex items-center justify-between p-6"><Logo /><button onClick={() => setOpen(false)} aria-label="Close menu" className="text-3xl">×</button></div>
            <nav className="border-t border-line px-6">{nav.map(([l, h]) => <Link key={h} href={h} className="block border-b border-emerald-200 py-5 text-lg active:border-y-4 active:border-brand focus-visible:border-y-4 focus-visible:border-brand">{l}</Link>)}</nav>
            <div className="grid gap-3 p-6">
              <Link href="/signup" className="btn-primary">Free trial</Link>
              <Link href="/contact" className="btn-outline">Contact sales</Link>
              <Link href="/contact?topic=demo" className="btn-soft">Your Firmscope One demo <span className="text-brand">↗</span></Link>
              <Link href="/login" className="py-3 text-center text-lg">Log in</Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
