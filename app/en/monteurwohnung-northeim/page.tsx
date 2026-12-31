import { StayPage } from "@/components/StayPage";
import { createStayMetadata } from "@/lib/metadata";

export const metadata = createStayMetadata("en", "monteurwohnung-northeim");

export default function Page() {
  return <StayPage locale="en" slug="monteurwohnung-northeim" />;
}
