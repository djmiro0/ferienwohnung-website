import { StayPage } from "@/components/StayPage";
import { createStayMetadata } from "@/lib/metadata";

export const metadata = createStayMetadata("de", "ferienwohnung-langenholtensen");

export default function Page() {
  return <StayPage locale="de" slug="ferienwohnung-langenholtensen" />;
}
