import { StayPage } from "@/components/StayPage";
import { createStayMetadata } from "@/lib/metadata";

export const metadata = createStayMetadata("de", "monteurwohnung-northeim");

export default function Page() {
  return <StayPage locale="de" slug="monteurwohnung-northeim" />;
}
