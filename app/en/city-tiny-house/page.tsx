import { StayPage } from "@/components/StayPage";
import { createStayMetadata } from "@/lib/metadata";

export const metadata = createStayMetadata("en", "city-tiny-house");

export default function Page() {
  return <StayPage locale="en" slug="city-tiny-house" />;
}
