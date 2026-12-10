import { HomePage } from "@/components/HomePage";
import { getMessages } from "@/lib/i18n";
import { createHomeMetadata } from "@/lib/metadata";

const messages = getMessages("en");

export const metadata = createHomeMetadata("en", messages);

export default function Page() {
  return <HomePage locale="en" messages={messages} />;
}
