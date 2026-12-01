import { EbookSection } from '../types/ebook';

export const DOC1_SECTIONS: EbookSection[] = [
  {
    id: 'doc1-cert-overview',
    docId: 'doc1',
    chapter: '항공종사자 전문교육기관 지정서',
    code: '별지 제58호서식',
    title: '지정서 기본사항 및 지정조건',
    pdfPage: 1,
    summary:
      '항공안전법 제48조 제3항 및 시행규칙 제104조 제4항에 의거하여 한국항공대학교 비행교육원을 항공종사자 전문교육기관(지정서 번호 1986-ATO-F-001-04)으로 지정한 최상위 인가 문서입니다.',
    content: [
      '본 지정서는 대한민국 국토교통부장관이 항공안전법 제48조 제3항 및 같은 법 시행규칙 제104조 제4항에 따라 한국항공대학교 비행교육원을 항공종사자 전문교육기관으로 공식 지정하였음을 증명합니다.',
      '지정조건(Limitation)에 따라 본 기관은 하위 문서인 「훈련운영기준(Training Specifications)」의 기재사항을 반드시 준수하여야 하며, 세부 학사·안전·비행교육 운영은 「교육규정」 및 「교육규정 부록」을 통해 이행됩니다.',
      '최초 지정일은 1986년 10월 23일이며, 현행 지정서의 발급일은 2026년 10월 27일, 유효기간은 2031년 11월 13일까지입니다.',
    ],
    tables: [
      {
        caption: '항공종사자 전문교육기관 지정서 공식 기재사항',
        headers: ['구분 (영문)', '공식 기재 내용'],
        rows: [
          ['지정서 번호 (Certificate No)', '1986-ATO-F-001-04'],
          ['설치자 (Name of Owner)', '학교법인 정석인하학원 (한국항공대학교 총장)'],
          ['전문교육기관의 명칭 (Name of ATO)', '한국항공대학교 비행교육원 (Flight Training Center, Korea Aerospace University)'],
          ['전문교육기관의 주소 (Address of ATO)', '경기도 고양시 덕양구 항공대학로 76'],
          ['지정조건 (Limitation)', '훈련운영기준(Training Specifications) 기재사항 준수'],
          ['유효기간 (Period of Validity)', '2031년 11월 13일까지'],
          ['발급일 / 최초 지정일', '2026년 10월 27일 (최초 지정일: 1986년 10월 23일)'],
          ['발급기관', '대한민국 국토교통부장관'],
        ],
      },
    ],
    links: [
      {
        targetSectionId: 'doc2-a001',
        label: '훈련운영기준 A001 발행 및 적용',
        direction: 'downstream',
        note: '지정서 조건의 구체적 적용 범위 및 분교 소재지 규정',
      },
      {
        targetSectionId: 'doc2-a006',
        label: '훈련운영기준 A006 설치자 및 조직',
        direction: 'downstream',
        note: '설치자(총장) 및 비행교육원 관리조직',
      },
      {
        targetSectionId: 'doc3-ch1-2',
        label: '교육규정 제2조·제3조 명칭 및 소재지',
        direction: 'downstream',
        note: '내부 규정상 교육기관 명칭과 본교·분교 주소',
      },
    ],
    keywords: ['지정서', '1986-ATO-F-001-04', '정석인하학원', '항공안전법', '유효기간', '국토교통부장관'],
  },
  {
    id: 'doc1-cert-courses',
    docId: 'doc1',
    chapter: '항공종사자 전문교육기관 지정서',
    code: '지정 교육과정',
    title: '인가 교육과정명 (5개 과정) 및 4대 문서 연계',
    pdfPage: 1,
    summary:
      '지정서에 등재된 5개 정규 비행교육과정과 각 과정에 대응하는 훈련운영기준(B001), 교육규정(제4조·제50조), 교육규정 부록(부록 1~5)을 직접 연결합니다.',
    content: [
      '지정서 상 인가된 5개 전문교육과정(비행기)은 훈련운영기준 B001에서 정하는 학과·실기 최소이수시간과 교육규정 제50조(제주·울진 교과과정), 그리고 교육규정 부록 1~5의 세부 실기·학과 과목 운영계획으로 단계별 구체화됩니다.',
      '아래 연계표의 각 항목을 선택하면 해당 과정의 훈련운영기준, 교육규정 교과표, 부록 세부 커리큘럼으로 즉시 이동할 수 있습니다.',
    ],
    tables: [
      {
        caption: '지정 교육과정 5종 및 하위 문서 매핑',
        headers: ['순번', '교육과정명 (한글)', '영문 과정명', '문서 2 근거', '문서 3 근거', '문서 4 부록'],
        rows: [
          ['1', '자가용 조종사과정', 'Private Pilot Course : Airplane', 'B001.b', '제50조', '부록 1'],
          ['2', '사업용 조종사과정', 'Commercial Pilot Course : Airplane', 'B001.d', '제50조 나.2)', '부록 3'],
          ['3', '계기비행증명과정', 'Instrument Rating Course : Airplane', 'B001.c', '제50조', '부록 2'],
          ['4', '조종교육증명과정', 'Instructor Pilot Course : Airplane', 'B001.f', '제50조', '부록 5'],
          ['5', '조종사 등급한정 추가과정', 'Type Rating add-on Course : Airplane', 'B001.e', '제50조 나.4)', '부록 4'],
        ],
      },
    ],
    links: [
      {
        targetSectionId: 'doc2-b001',
        label: '훈련운영기준 B001 전문교육과정',
        direction: 'downstream',
        note: '5개 지정과정의 학과·실기 법정 최소시간',
      },
      {
        targetSectionId: 'doc3-ch1-4',
        label: '교육규정 제4조 교육과정의 명칭',
        direction: 'downstream',
        note: '교육규정상 과정 분류 및 신입 교관임용과정',
      },
      {
        targetSectionId: 'doc3-ch10-50-jeju',
        label: '교육규정 제50조 제주비행훈련원 교과과정',
        direction: 'downstream',
      },
      {
        targetSectionId: 'doc3-ch10-50-uljin',
        label: '교육규정 제50조 울진비행훈련원 교과과정',
        direction: 'downstream',
      },
      {
        targetSectionId: 'doc4-app1-1',
        label: '부록 1 자가용과정',
        direction: 'downstream',
      },
      {
        targetSectionId: 'doc4-app2-1',
        label: '부록 2 계기과정',
        direction: 'downstream',
      },
      {
        targetSectionId: 'doc4-app3-1',
        label: '부록 3 사업용과정',
        direction: 'downstream',
      },
      {
        targetSectionId: 'doc4-app4-1',
        label: '부록 4 등급한정 추가과정',
        direction: 'downstream',
      },
      {
        targetSectionId: 'doc4-app5-1',
        label: '부록 5 조종교육증명과정',
        direction: 'downstream',
      },
    ],
    keywords: [
      '자가용 조종사과정',
      '사업용 조종사과정',
      '계기비행증명과정',
      '조종교육증명과정',
      '등급한정 추가과정',
    ],
  },
];
