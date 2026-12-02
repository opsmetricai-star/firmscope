import { headers } from "next/headers";
import { pickSiteUrl } from "./site-url";

export async function siteUrl() {
  const h = await headers();
  return pickSiteUrl(process.env.NEXT_PUBLIC_SITE_URL, h.get("x-forwarded-host") ?? h.get("host"), h.get("x-forwarded-proto"));
}
