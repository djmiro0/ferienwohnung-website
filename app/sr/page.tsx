import { HomePage } from "@/components/HomePage";
import { getMessages } from "@/lib/i18n";
import { createHomeMetadata } from "@/lib/metadata";

const messages = getMessages("sr");

export const metadata = createHomeMetadata("sr", messages);

export default function Page() {
  return <HomePage locale="sr" messages={messages} />;
}
