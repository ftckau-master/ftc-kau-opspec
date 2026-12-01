export type DocId = 'doc1' | 'doc2' | 'doc3' | 'doc4';

export type LinkDirection = 'upstream' | 'lateral' | 'downstream';

export interface CrossLink {
  targetSectionId: string;
  label: string;
  direction: LinkDirection;
  note?: string;
}

export interface TableData {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface EbookSection {
  id: string;
  docId: DocId;
  chapter: string;
  code: string;
  title: string;
  pdfPage: number;
  summary: string;
  content: string[];
  tables?: TableData[];
  links: CrossLink[];
  keywords: string[];
}

export interface DocumentMeta {
  id: DocId;
  numberLabel: string;
  shortTitle: string;
  fullTitle: string;
  subtitle: string;
  docCode: string;
  effectiveDate: string;
  revisionLabel: string;
  authority: string;
  originalFileName: string;
  totalPages: number;
  description: string;
}

export interface PdfLinkItem {
  url: string;
  label?: string;
  updatedAt?: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  english?: string;
  aliases?: string[];
  category: '조직·자격' | '교육·평가' | '비행·운항' | '규정·시스템';
  definition: string;
  relatedSectionIds: string[];
}

export interface IndexEntry {
  id: string;
  title: string;
  category: '교육과정' | '항공기·시설·장비' | '교관·평가·품질' | '학사·안전·행정';
  initialConsonant: string;
  description: string;
  sectionIds: string[];
}

export interface OfficialRevisionRecord {
  id: string;
  docId: DocId;
  docLabel: string;
  revNo: string;
  date: string;
  author: string;
  summary: string;
  beforeSummary: string;
  afterSummary: string;
  affectedSectionIds: string[];
}

export interface SectionOverride {
  sectionId: string;
  summary: string;
  content: string[];
  updatedAt: string;
  updatedBy: string;
}

export interface UserAuditLog {
  id: string;
  timestamp: string;
  editorName: string;
  editorRole: string;
  docId: string;
  sectionId: string;
  sectionCode: string;
  sectionTitle: string;
  changeType: string;
  reason: string;
  beforeText: string;
  afterText: string;
}
