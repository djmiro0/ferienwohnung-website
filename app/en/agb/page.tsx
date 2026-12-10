import { TermsPage } from "@/components/TermsPage";
import { createTermsMetadata } from "@/lib/metadata";

export const metadata = createTermsMetadata("en");

export default function Page() {
  return <TermsPage locale="en" />;
}
