import ContentPage from "@/components/ContentPage";
export const metadata = { title: "Solutions" };
export default function Page() {
  return <ContentPage tag="Solutions" title="Built for the teams that own revenue." intro="One AI decision layer across sales, marketing and revenue operations." items={[["Sales leadership","Direct capacity to high-priority accounts with AI scores and recommended actions."],["Marketing","Build sharper campaign segments from the same records sales teams act on."],["Revenue operations","Govern data sources, control credit spend and automate enrichment and analysis."]]} />;
}
