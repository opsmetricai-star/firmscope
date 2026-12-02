import ContentPage from "@/components/ContentPage";
export const metadata = { title: "Platform" };
export default function Page() {
  return <ContentPage tag="Platform" title="The AI core for B2B revenue operations." intro="Firmscope analyzes account data, predicts priority, recommends decisions and automates research in one governed workspace." items={[["AI account analysis","Focus revenue capacity where it counts. The AI scores each account, names the risks and recommends the next action."],["Automated analysis runs","Compress research time by analyzing a batch of new accounts in a single run."],["Waterfall enrichment","Lower the cost of bad data with scored matches for missing email addresses and phone numbers."],["Accounts, contacts and lists","Move from analysis to execution on one shared set of records."]]} />;
}
