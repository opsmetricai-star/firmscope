import ContentPage from "@/components/ContentPage";
export const metadata = { title: "Terms of Use" };
export default function Page() {
  return <ContentPage tag="Legal" title="Terms of Use" intro="The conditions for using the Firmscope service." items={[["Business use","The service is offered to businesses and their authorized staff."],["Customer data","Customers keep ownership of uploaded data and are responsible for the right to use it."],["Acceptable use","The service may not be used for unlawful outreach, unauthorized data collection or interference with the platform."],["AI output","AI scores and recommendations are estimates. Customers must review them before acting."],["Subscriptions","Paid plans are billed monthly through Stripe. Monthly credits do not carry over."],["Availability","The service is provided as available and may change as the platform develops."]]} />;
}
