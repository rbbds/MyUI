// Types for guides.mjs, so the product site (TypeScript) can read the guide texts.
export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  steps?: string[];
  bullets?: string[];
  code?: string;
  codeFirst?: boolean;
  /** Language of the code block. Default: tsx for code with import or export, bash for npm, otherwise css. */
  lang?: string;
  table?: { head: string[]; rows: string[][] };
  note?: string;
}
export interface Guide { id: string; title: string; intro: string; /** About code only: not on the Figma page How to use. */ codeOnly?: boolean; sections: GuideSection[] }
export const guides: Guide[];
export const figmaChangelog: { version: string; items: string[] }[];
