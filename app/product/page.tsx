import ContentPage from "@/components/ContentPage";
export const metadata = { title: "Product" };
export default function Page() {
  return <ContentPage tag="Firmscope One" title="One workspace for your accounts." intro="The tools in your Firmscope workspace today." items={[
    ["Accounts and contacts", "Add records by hand or import a CSV, then search them."],
    ["Waterfall enrichment", "Fill missing emails and phone numbers from the sources you load, with a confidence score."],
    ["Lists", "Group contacts into working lists for a campaign or territory."],
    ["AI account briefs", "Generate a structured brief from the records you hold on an account."],
  ]} />;
}
