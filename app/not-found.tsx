import Link from "next/link";
import SiteShell from "@/components/SiteShell";
export default function NotFound() {
  return <SiteShell><section className="wrap py-32 text-center"><h1 className="display text-5xl">This page does not exist.</h1><Link href="/signup" className="btn-primary mt-8">Sign up</Link></section></SiteShell>;
}
