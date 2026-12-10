import { LegalPage } from "@/components/LegalPage";
import { getMessages } from "@/lib/i18n";
import { createLegalMetadata } from "@/lib/metadata";

const messages = getMessages("sr");

export const metadata = createLegalMetadata("sr", messages, "privacy");

export default function Page() {
  return <LegalPage locale="sr" messages={messages} page="privacy" />;
}
