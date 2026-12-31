import { StayPage } from "@/components/StayPage";
import { createStayMetadata } from "@/lib/metadata";

export const metadata = createStayMetadata("sr", "monteurwohnung-northeim");

export default function Page() {
  return <StayPage locale="sr" slug="monteurwohnung-northeim" />;
}
