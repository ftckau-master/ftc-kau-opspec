import { DocumentMeta } from '../types/ebook';

export const DOCUMENTS_META: DocumentMeta[] = [
  {
    id: 'doc1',
    numberLabel: '문서 1',
    shortTitle: '전문교육기관 지정서',
    fullTitle: '항공종사자 전문교육기관 지정서',
    subtitle: 'Certificate of Approved Training Organization (별지 제58호서식)',
    docCode: '1986-ATO-F-001-04',
    effectiveDate: '2026.10.27. (유효 ~2031.11.13.)',
    revisionLabel: '최초 지정 1986.10.23.',
    authority: '국토교통부장관',
    originalFileName: '1 전문교육기관 지정서(261027).pdf',
    totalPages: 2,
    description:
      '항공안전법 제48조 제3항 및 시행규칙 제104조 제4항에 따라 국토교통부가 발급한 한국항공대학교 비행교육원 최상위 공식 지정서입니다.',
  },
  {
    id: 'doc2',
    numberLabel: '문서 2',
    shortTitle: '훈련운영기준',
    fullTitle: '한국항공대 전문교육기관 훈련운영기준',
    subtitle: 'Training Specifications · (비교원 2-1-7)',
    docCode: '1986-ATO-F-001-04 · 개정 11차',
    effectiveDate: '2026.10.27. (유효 ~2031.11.13.)',
    revisionLabel: '제정 2020.06.29. / 개정 11',
    authority: '국토교통부 항공안전정책과',
    originalFileName: '2 (비교원2-1-7전문교육기관 훈련운영기준(261027).pdf',
    totalPages: 50,
    description:
      '지정서 조건에 따라 항공기·비행훈련장치·분교·정원·책임관리자·교관·전문/특별/기타교육과정·정비·품질보증 기준을 규정한 운영 인가 기준입니다.',
  },
  {
    id: 'doc3',
    numberLabel: '문서 3',
    shortTitle: '교육규정',
    fullTitle: '한국항공대 전문교육기관 교육규정',
    subtitle: 'Training and Procedure Manual · (비교원 2-1-7)',
    docCode: '제1장~제13장 · 개정 10차',
    effectiveDate: '2026.10.27. 승인',
    revisionLabel: '제정 1986.05.01. / 개정 10',
    authority: '국토교통부 승인 · 한국항공대학교 비행교육원',
    originalFileName: '3 (비교원2-1-7전문교육기관 교육규정(261027).pdf',
    totalPages: 56,
    description:
      '조직·임무·학사·평가·품질관리·비행안전절차·교과과정·위원회 등 비행교육원 내부 운영 전반을 규율하는 본문 규정(제1조~제66조 및 별지)입니다.',
  },
  {
    id: 'doc4',
    numberLabel: '문서 4',
    shortTitle: '교육규정 부록',
    fullTitle: '한국항공대 전문교육기관 교육규정 부록',
    subtitle: 'Course Syllabi & Operational Plans (부록 1~6)',
    docCode: '부록 1~6 · Ver.1',
    effectiveDate: '2026.10.27.',
    revisionLabel: '신규 편성 Ver.1 (제52조의1)',
    authority: '한국항공대학교 비행교육원',
    originalFileName: '4 (비교원2-1-7전문교육기관 교육규정 부록(26.10.27).pdf',
    totalPages: 291,
    description:
      '교육규정 제52조의1에 따라 자가용·계기·사업용·다발등급한정·조종교육증명·비행교관 임용과정의 학과/실기 세부 운영계획서와 Lesson별 실기표준을 수록한 실행 교범입니다.',
  },
];

export const DOC_MAP = Object.fromEntries(DOCUMENTS_META.map((d) => [d.id, d])) as Record<
  DocumentMeta['id'],
  DocumentMeta
>;
