import type { Messages } from "@/lib/i18n";

function gallery(prefix: string, alts: string[]) {
  return alts.map((alt, index) => ({
    src: `/images/${prefix}-${String(index + 1).padStart(2, "0")}.jpg`,
    alt,
  }));
}

export function getPhotos(messages: Messages) {
  const [tiny, apartment] = messages.accommodations.items;
  const tinyHouse = gallery("tiny-house", tiny.photoAlts);
  const langenholtensen = gallery("ferienwohnung-langenholtensen", apartment.photoAlts);

  return {
    galleries: [tinyHouse, langenholtensen],
    hero: tinyHouse[1],
    business: langenholtensen[5],
  };
}
