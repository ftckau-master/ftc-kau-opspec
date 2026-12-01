import { DOC1_SECTIONS } from './doc1';
import { DOC2_SECTIONS } from './doc2';
import { DOC3_SECTIONS } from './doc3';
import { DOC4_SECTIONS } from './doc4';
import { DocId, EbookSection, SectionOverride } from '../types/ebook';

export const ALL_SECTIONS: EbookSection[] = [
  ...DOC1_SECTIONS,
  ...DOC2_SECTIONS,
  ...DOC3_SECTIONS,
  ...DOC4_SECTIONS,
];

export const SECTIONS_BY_ID: Record<string, EbookSection> = Object.fromEntries(
  ALL_SECTIONS.map((s) => [s.id, s])
);

export const SECTIONS_BY_DOC: Record<DocId, EbookSection[]> = {
  doc1: DOC1_SECTIONS,
  doc2: DOC2_SECTIONS,
  doc3: DOC3_SECTIONS,
  doc4: DOC4_SECTIONS,
};

export function getEffectiveSection(
  section: EbookSection,
  overrides: Record<string, SectionOverride>
): EbookSection {
  const ov = overrides[section.id];
  if (!ov) return section;
  return {
    ...section,
    summary: ov.summary,
    content: ov.content,
  };
}

export function formatSectionPlainText(section: EbookSection): string {
  return [section.summary, ...section.content].join('\n\n');
}
