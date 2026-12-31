import { StayPage } from "@/components/StayPage";
import { createStayMetadata } from "@/lib/metadata";

export const metadata = createStayMetadata("sr", "ferienwohnung-langenholtensen");

export default function Page() {
  return <StayPage locale="sr" slug="ferienwohnung-langenholtensen" />;
}
