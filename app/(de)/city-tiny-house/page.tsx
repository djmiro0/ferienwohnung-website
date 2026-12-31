import { StayPage } from "@/components/StayPage";
import { createStayMetadata } from "@/lib/metadata";

export const metadata = createStayMetadata("de", "city-tiny-house");

export default function Page() {
  return <StayPage locale="de" slug="city-tiny-house" />;
}
