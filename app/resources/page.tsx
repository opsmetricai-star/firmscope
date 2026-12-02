import ContentPage from "@/components/ContentPage";
export const metadata = { title: "Resources" };
export default function Page() {
  return <ContentPage tag="Resources" title="Getting started with Firmscope." intro="Four steps from an empty workspace to your first brief." items={[
    ["Import accounts", "CSV columns: name, domain, industry, employees, notes."],
    ["Import contacts", "CSV columns: full_name, title, company_domain, email, phone."],
    ["Load sources", "CSV columns: full_name, company_domain, email, phone, observed_at (YYYY-MM-DD)."],
    ["Enrich and brief", "Run enrichment from Contacts, then create a brief from AI briefs."],
  ]} />;
}
