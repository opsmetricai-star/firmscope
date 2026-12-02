import ContentPage from "@/components/ContentPage";
export const metadata = { title: "Data" };
export default function Page() {
  return <ContentPage tag="Data" title="Your sources, weighed fairly." intro="Firmscope does not sell a contact database. It matches data you are entitled to use." items={[
    ["Source reliability", "You give each source a trust rating from 1 to 5 when you import it. It counts for half of the score."],
    ["Recency", "Newer observations score higher, fading to nothing over two years."],
    ["Agreement", "Values confirmed by several sources rise in the ranking."],
  ]} />;
}
