import { StayPage } from "@/components/StayPage";
import { createStayMetadata } from "@/lib/metadata";

export const metadata = createStayMetadata("en", "ferienwohnung-langenholtensen");

export default function Page() {
  return <StayPage locale="en" slug="ferienwohnung-langenholtensen" />;
}
