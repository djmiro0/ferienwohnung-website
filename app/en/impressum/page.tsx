import { LegalPage } from "@/components/LegalPage";
import { getMessages } from "@/lib/i18n";
import { createLegalMetadata } from "@/lib/metadata";

const messages = getMessages("en");

export const metadata = createLegalMetadata("en", messages, "imprint");

export default function Page() {
  return <LegalPage locale="en" messages={messages} page="imprint" />;
}
