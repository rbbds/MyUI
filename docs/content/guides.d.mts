// Types for guides.mjs, so the product site (TypeScript) can read the guide texts.
export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  steps?: string[];
  bullets?: string[];
  code?: string;
  codeFirst?: boolean;
  table?: { head: string[]; rows: string[][] };
  note?: string;
}
export interface Guide { id: string; title: string; intro: string; sections: GuideSection[] }
export const guides: Guide[];
export const figmaChangelog: { version: string; items: string[] }[];
