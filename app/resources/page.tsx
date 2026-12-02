import ContentPage from "@/components/ContentPage";
export const metadata = { title: "Resources" };
export default function Page() {
  return <ContentPage tag="Resources" title="From raw records to AI decisions." intro="A four-step rollout for revenue operations teams." items={[["Import accounts","CSV columns: name, domain, industry, employees, notes."],["Import contacts","CSV columns: full_name, title, company_domain, email, phone."],["Load sources","CSV columns: full_name, company_domain, email, phone, observed_at (YYYY-MM-DD)."],["Enrich and analyze","Run enrichment from Contacts, then run AI analysis from AI analysis."]]} />;
}
