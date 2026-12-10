import { TermsPage } from "@/components/TermsPage";
import { createTermsMetadata } from "@/lib/metadata";

export const metadata = createTermsMetadata("de");

export default function GermanTermsPage() {
  return <TermsPage locale="de" />;
}
