import ContentPage from "@/components/ContentPage";
export const metadata = { title: "Data" };
export default function Page() {
  return <ContentPage tag="Data" title="Data quality that protects revenue." intro="Firmscope scores the licensed data a company supplies, so every decision rests on the strongest available record." items={[["Source reliability","Operators rate each source from 1 to 5. The rating makes up half of the match score."],["Recency","Newer observations score higher, with the recency weight fading over two years."],["Agreement","Values confirmed by several sources rise in the ranking."]]} />;
}
