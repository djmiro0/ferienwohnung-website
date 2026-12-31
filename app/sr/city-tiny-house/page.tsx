import { StayPage } from "@/components/StayPage";
import { createStayMetadata } from "@/lib/metadata";

export const metadata = createStayMetadata("sr", "city-tiny-house");

export default function Page() {
  return <StayPage locale="sr" slug="city-tiny-house" />;
}
