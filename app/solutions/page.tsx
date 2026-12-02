import ContentPage from "@/components/ContentPage";
export const metadata = { title: "Solutions" };
export default function Page() {
  return <ContentPage tag="Solutions" title="Built for teams that carry pipeline." intro="Different jobs, one shared set of records." items={[
    ["Sales", "Prepare outreach with account briefs and fuller contact details."],
    ["Marketing", "Build focused contact lists from the same records sales works from."],
    ["Revenue operations", "Import data, rate your sources and see how many credits are used."],
  ]} />;
}
