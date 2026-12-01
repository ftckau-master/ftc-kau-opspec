import { EbookSection } from '../types/ebook';

export const DOC1_SECTIONS: EbookSection[] = [
  {
    id: 'doc1-cert-overview',
    docId: 'doc1',
    chapter: '항공종사자 전문교육기관 지정서',
    code: '별지 제58호서식 · 본문',
    title: '항공종사자 전문교육기관 지정서 전문 (국문·영문 원문)',
    pdfPage: 1,
    summary:
      '항공안전법 시행규칙 [별지 제58호서식]에 따라 대한민국 국토교통부장관이 한국항공대학교 비행교육원(지정서 번호 1986-ATO-F-001-04)에 발급한 최상위 공식 지정서 전문입니다.',
    content: [
      '■ 항공안전법 시행규칙 [별지 제58호서식]',
      '대 한 민 국 국 토 교 통 부 / Republic of Korea, Ministry of Land, Infrastructure and Transport · 지정서 번호(Certificate No): 1986-ATO-F-001-04',
      '항공종사자 전문교육기관 지정서 (Certificate of Approved Training Organization)',
      '위 교육기관을 「항공안전법」 제48조 제3항 및 같은 법 시행규칙 제104조 제4항에 따라 항공종사자 전문교육기관으로 지정합니다. (This Certificate is issued pursuant to Article 48-3 of Aviation Safety Act and Article 104-4 of Enforcement Regulation of Aviation Safety Act of the Republic of Korea.)',
      '지정조건(Limitation): 훈련운영기준(Training Specifications) 기재사항 준수 (Comply with mentioned items of Training Specifications)',
      '유효기간(Period of Validity): 2031년 11월 13일까지 (Valid Until Nov. 13. 2031)',
      '발급일(Date of issue): 2026년 10월 27일 (최초 지정일 : 1986년 10월 23일) · 국토교통부장관 [국토교통부장관인] (Ministry of Land, Infrastructure and Transport)',
    ],
    tables: [
      {
        caption: '항공종사자 전문교육기관 지정서 기재사항 원문',
        headers: ['항목 (영문 표기)', '공식 기재 원문'],
        rows: [
          ['지정서 번호 (Certificate No)', '1986-ATO-F-001-04'],
          [
            '설치자 (Name of Owner)',
            '학교법인 정석인하학원(한국항공대학교 총장) / Jeong seok Inha Academy School Foundation (The President of a Korea Aerospace University)',
          ],
          [
            '전문교육기관의 명칭 (Name of ATO)',
            '한국항공대학교 비행교육원 (Flight Training Center, Korea Aerospace University)',
          ],
          [
            '전문교육기관의 주소 (Address of ATO)',
            '경기도 고양시 덕양구 항공대학로76 (76, Hanggongdaehak-ro, Deogyang-gu, Goyang-si, Gyeonggi-do, Republic of Korea)',
          ],
          [
            '지정조건 (Limitation)',
            '훈련운영기준(Training Specifications) 기재사항 준수 (Comply with mentioned items of Training Specifications)',
          ],
          ['유효기간 (Period of Validity)', '2031년 11월 13일까지 (Valid Until Nov. 13. 2031)'],
          ['발급일 (Date of issue)', '2026년 10월 27일 (최초 지정일 : 1986년 10월 23일)'],
          ['발급권자', '국토교통부장관 (Ministry of Land, Infrastructure and Transport)'],
        ],
      },
    ],
    links: [
      {
        targetSectionId: 'doc1-cert-courses',
        label: '지정 교육과정명 (5개 과정) 원문',
        direction: 'lateral',
      },
      {
        targetSectionId: 'doc2-rev',
        label: '훈련운영기준 표지 및 개정기록부',
        direction: 'downstream',
      },
      {
        targetSectionId: 'doc2-a001',
        label: '훈련운영기준 A001 발행 및 적용',
        direction: 'downstream',
      },
      {
        targetSectionId: 'doc2-a006',
        label: '훈련운영기준 A006 설치자 및 조직',
        direction: 'downstream',
      },
      {
        targetSectionId: 'doc3-ch1-1',
        label: '교육규정 제1조 목적',
        direction: 'downstream',
      },
      {
        targetSectionId: 'doc3-ch1-2',
        label: '교육규정 제2조 명칭 · 제3조 소재지',
        direction: 'downstream',
      },
    ],
    keywords: [
      '지정서',
      '별지 제58호서식',
      '1986-ATO-F-001-04',
      '정석인하학원',
      '항공안전법 제48조',
      '2031년 11월 13일',
      '1986년 10월 23일',
    ],
  },
  {
    id: 'doc1-cert-courses',
    docId: 'doc1',
    chapter: '항공종사자 전문교육기관 지정서',
    code: '교육과정명 (Training course)',
    title: '지정 교육과정명 5개 과정 원문 및 하위 규정 연계',
    pdfPage: 1,
    summary:
      '지정서 「교육과정명(Training course)」 난에 명시된 5개 정규 비행교육과정 원문과 각 과정을 구체화하는 훈련운영기준·교육규정·교육규정 부록 연계표입니다.',
    content: [
      '○ 자가용 조종사과정 (Private Pilot Course : Airplane)',
      '○ 사업용 조종사과정 (Commercial Pilot Course : Airplane)',
      '○ 계기비행증명과정 (Instrument Rating Course : Airplane)',
      '○ 조종교육증명과정 (Instructor Pilot Course : Airplane)',
      '○ 조종사 등급한정 추가과정 (Type Rating add-on Course : Airplane)',
      '위 5개 인가 교육과정은 지정조건에 따라 훈련운영기준(B001)의 학과·실기 최소시간 기준을 준수하여야 하며, 교육규정(제4조 및 제50조)과 교육규정 부록(부록 1~5)으로 세부 운영계획이 집행된다.',
    ],
    tables: [
      {
        caption: '지정서 등재 5개 교육과정 원문 및 4대 문서 연계 매핑',
        headers: ['순번', '지정서 원문 표기 (한글 / 영문)', '문서 2 (훈련운영기준)', '문서 3 (교육규정)', '문서 4 (부록)'],
        rows: [
          ['1', '자가용 조종사과정 (Private Pilot Course : Airplane)', 'B001.b · B002(위탁)', '제4조 · 제50조 · 별지3', '부록 1-1 · 1-2'],
          ['2', '사업용 조종사과정 (Commercial Pilot Course : Airplane)', 'B001.d', '제4조 · 제50조 나.2)', '부록 3-1 · 3-2'],
          ['3', '계기비행증명과정 (Instrument Rating Course : Airplane)', 'B001.c · A016(FTD)', '제4조 · 제50조', '부록 2-1 · 2-2'],
          ['4', '조종교육증명과정 (Instructor Pilot Course : Airplane)', 'B001.f · A013', '제4조 · 제50조', '부록 5-1 · 5-2'],
          ['5', '조종사 등급한정 추가과정 (Type Rating add-on Course : Airplane)', 'B001.e · B002(다발위탁)', '제4조 · 제50조 나.4)', '부록 4-1 · 4-2'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc1-cert-overview', label: '지정서 기본사항 및 지정조건', direction: 'lateral' },
      { targetSectionId: 'doc2-b001', label: '훈련운영기준 B001 전문교육과정', direction: 'downstream' },
      { targetSectionId: 'doc3-ch1-4', label: '교육규정 제4조 교육과정 명칭', direction: 'downstream' },
      { targetSectionId: 'doc3-ch10-50-jeju', label: '교육규정 제50조 제주 교과과정', direction: 'downstream' },
      { targetSectionId: 'doc3-ch10-50-uljin', label: '교육규정 제50조 울진 교과과정', direction: 'downstream' },
      { targetSectionId: 'doc4-app1-1', label: '부록 1 자가용과정', direction: 'downstream' },
      { targetSectionId: 'doc4-app2-1', label: '부록 2 계기과정', direction: 'downstream' },
      { targetSectionId: 'doc4-app3-1', label: '부록 3 사업용과정', direction: 'downstream' },
      { targetSectionId: 'doc4-app4-1', label: '부록 4 등급한정 추가과정', direction: 'downstream' },
      { targetSectionId: 'doc4-app5-1', label: '부록 5 조종교육증명과정', direction: 'downstream' },
    ],
    keywords: [
      '자가용 조종사과정',
      '사업용 조종사과정',
      '계기비행증명과정',
      '조종교육증명과정',
      '조종사 등급한정 추가과정',
    ],
  },
];
