import { EbookSection } from '../types/ebook';

export const DOC2_SECTIONS: EbookSection[] = [
  {
    id: 'doc2-a001',
    docId: 'doc2',
    chapter: 'PART A. 일반사항',
    code: 'A001',
    title: '발행 및 적용 (Issuance and Applicability)',
    pdfPage: 6,
    summary:
      '한국항공대학교 비행교육원(고양시 본교, 제주비행훈련원, 울진비행훈련원)에 적용되는 훈련운영기준의 발행 근거·담당 부서·연락처 및 유효기간을 규정합니다.',
    content: [
      '가. 본 훈련운영기준은 「항공안전법」 제48조 및 같은 법 시행규칙 제104조에 따라 한국항공대학교 비행교육원(이하 "전문교육기관"이라 한다)에 발행하며, 본교 및 인가된 분교(제주·울진)의 모든 비행·학과 훈련 운영에 적용한다.',
      '나. 본교 주소는 경기도 고양시 덕양구 항공대학로 76이며, 분교는 정석비행장(제주비행훈련원) 및 울진비행장(울진비행훈련원)에 둔다.',
      '다. 훈련운영기준 관련 공식 연락처는 02-300-0328(이메일: junlee@kau.ac.kr)이며, 적용일은 2026년 10월 27일, 유효기간은 2031년 11월 13일까지이다.',
    ],
    tables: [
      {
        caption: '훈련운영기준 A001 기본 식별 정보',
        headers: ['항목', '내용'],
        rows: [
          ['문서번호', '(비교원 2-1-7) 한국항공대 전문교육기관 훈련운영기준'],
          ['지정서 번호', '1986-ATO-F-001-04'],
          ['제정 / 현행 개정', '2020.06.29. 제정 / 2026.10.27. 개정 11차 (유효 2031.11.13.)'],
          ['발급권자', '국토교통부 항공안전정책과장'],
          ['소재지 (본교 / 분교)', '경기도 고양시 항공대학로 76 / 정석비행장(제주) / 울진비행장(울진)'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc1-cert-overview', label: '지정서 1986-ATO-F-001-04', direction: 'upstream' },
      { targetSectionId: 'doc2-a008', label: 'A008 분교 현황 및 책임자', direction: 'lateral' },
      { targetSectionId: 'doc3-ch1-1', label: '교육규정 제1조~제3조 총칙', direction: 'downstream' },
    ],
    keywords: ['A001', '발행 및 적용', '본교', '제주비행훈련원', '울진비행훈련원', 'junlee@kau.ac.kr'],
  },
  {
    id: 'doc2-a002',
    docId: 'doc2',
    chapter: 'PART A. 일반사항',
    code: 'A002',
    title: '정의 및 약어 (Definitions and Abbreviations)',
    pdfPage: 7,
    summary:
      '책임관리자, 전문교육기관, 훈련생, 훈련운영기준, 분교, 전문/특별/기타교육과정, 주임교관, 실기교관, 학과교관, 실기시험관(a~m)의 공식 정의를 규정합니다.',
    content: [
      '본 훈련운영기준에서 사용하는 주요 용어의 정의는 아래 표와 같으며, 교육규정 및 부록 전반의 해석 기준으로 적용된다.',
      '용어집(Glossary) 탭과 본문 내 밑줄 표시된 용어를 클릭하면 해당 용어가 참조되는 모든 조항으로 바로 이동할 수 있다.',
    ],
    tables: [
      {
        caption: 'A002 공식 정의 목록 (a~m)',
        headers: ['기호', '용어', '핵심 정의'],
        rows: [
          ['a', '책임관리자 (Accountable Manager)', '교육기관의 모든 인적·재정적·안전 및 규정 준수 책임을 총괄하는 대표자'],
          ['b', '전문교육기관 (ATO)', '항공안전법 제48조에 따라 국토교통부장관의 지정을 받은 조종사 교육기관'],
          ['c', '훈련생 (Student / Trainee)', '인가된 교육과정에 정식 입과하여 교육훈련을 받는 자'],
          ['d', '훈련운영기준 (Training Specifications)', '전문교육기관 지정서에 부속되어 훈련 범위·시설·장비·정원을 명시한 법적 문서'],
          ['e', '훈련시간 (Training Time)', '인가된 교과과정에 따라 교관의 지도 아래 이수한 학과 및 비행실기 시간'],
          ['f', '분교 (Satellite Base)', '본교 외에 국토교통부 인가를 받아 비행훈련을 수행하는 제주·울진 비행훈련원'],
          ['g', '전문교육과정 (Approved Course)', '지정서에 등재된 5개 정규 자격증명 및 한정과정'],
          ['h', '특별교육과정 (Special Course)', '면장전환, 비행경력축적, 해외위탁, 육상다발 국내위탁 등 특수 목적 과정'],
          ['i', '기타교육과정 (Other Course)', '편입과정, 기량유지과정, 야간비행 수탁과정 등'],
          ['j', '주임교관 (Chief Flight Instructor)', '분교 또는 과정별 비행·학과 교육 표준화 및 평가를 총괄하는 교관'],
          ['k', '실기교관 (Flight Instructor)', '비행기 또는 모의비행훈련장치를 이용하여 비행실기를 지도하는 교관'],
          ['l', '학과교관 (Ground Instructor)', '이론 학과목 및 구술 지식을 강의하는 교관'],
          ['m', '실기시험관 (Designated Examiner)', '단계·최종 실기평가 및 국토교통부 위촉 실기시험을 수행하는 평가관'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-a007', label: 'A007 책임관리자 지정', direction: 'lateral' },
      { targetSectionId: 'doc3-ch2-9', label: '교육규정 제9조 비행교관 구분 및 자격', direction: 'downstream' },
      { targetSectionId: 'doc3-ch7-29', label: '교육규정 제29조 평가 용어 정의', direction: 'downstream' },
    ],
    keywords: ['A002', '정의', '책임관리자', '분교', '주임교관', '실기교관', '학과교관', '실기시험관'],
  },
  {
    id: 'doc2-a003',
    docId: 'doc2',
    chapter: 'PART A. 일반사항',
    code: 'A003',
    title: '항공기 허가 (Authorized Aircraft)',
    pdfPage: 9,
    summary:
      '제주비행훈련원(C172S 6대) 및 울진비행훈련원(C172R 4대, C172S 7대, DA-42NG 1대)에 인가된 총 18대 훈련용 항공기 등록기호와 자체 운항정비 인가 범위를 명시합니다.',
    content: [
      '가. 전문교육기관이 훈련에 사용할 수 있도록 인가된 항공기는 제주비행훈련원 6대, 울진비행훈련원 12대 등 총 18대이다.',
      '나. b-1 및 b-2에 따라 운항정비 및 계획점검은 인가된 자체 정비조직과 정비프로그램(D001·D073)에 의거 수행한다.',
    ],
    tables: [
      {
        caption: '분교별 인가 훈련항공기 현황 (총 18대)',
        headers: ['구분 / 분교', '기종', '대수', '등록부호 (HL)', '운용 과정'],
        rows: [
          ['a-1 제주비행훈련원', 'Cessna 172S', '6대', 'HL1133, HL1134, HL1221, HL1222, HL1223, HL1224', 'PPL, IR, CFI'],
          ['a-2 울진비행훈련원', 'Cessna 172R', '4대', 'HL1081, HL1082, HL1086, HL1087', 'PPL, CPL'],
          ['a-2 울진비행훈련원', 'Cessna 172S', '7대', 'HL1131, HL1132, HL1135, HL1136, HL1171, HL1173, HL1175', 'PPL, IR, CPL, CFI'],
          ['a-2 울진비행훈련원', 'Diamond DA-42NG', '1대', 'HL2035', '다발등급한정(MEL), 교관임용'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-a009', label: 'A009 항공기 연간 비행시간 및 정원', direction: 'lateral' },
      { targetSectionId: 'doc2-d001', label: 'D001·D073 항공기 정비 및 검사 프로그램', direction: 'lateral' },
      { targetSectionId: 'doc3-ch6-25', label: '교육규정 제25조 항공기 연간 1,000시간 제한', direction: 'downstream' },
      { targetSectionId: 'doc4-app4-1', label: '부록 4 DA-42NG 다발등급한정 과정', direction: 'downstream' },
    ],
    keywords: ['A003', 'C172R', 'C172S', 'DA-42NG', 'HL1133', 'HL2035', '항공기 허가'],
  },
  {
    id: 'doc2-a004',
    docId: 'doc2',
    chapter: 'PART A. 일반사항',
    code: 'A004',
    title: '특별허가 및 제한사항 (Special Authorizations & Limitations)',
    pdfPage: 11,
    summary:
      '제주(3개 과정)와 울진(5개 과정)의 운영 과정별 특별허가와 학과·비행실기 교육장소 구분을 명시합니다.',
    content: [
      '가. 제주비행훈련원은 학부 과정 중심의 자가용 조종사과정, 계기비행증명과정, 조종교육증명과정 등 3개 전문교육과정을 운영한다.',
      '나. 울진비행훈련원은 자가용·계기·사업용·등급한정추가(육상다발)·조종교육증명 등 5개 전문교육과정을 모두 운영한다.',
      '다. 학과교육은 본교(고양) 및 각 분교 인가 강의실에서 실시하며, 비행실기교육은 정석비행장(제주) 및 울진비행장(울진) 공역·장주 및 인가된 야외비행 공항에서 실시한다.',
    ],
    links: [
      { targetSectionId: 'doc1-cert-courses', label: '지정서 5개 인가 교육과정', direction: 'upstream' },
      { targetSectionId: 'doc2-a008', label: 'A008 분교 시설 현황', direction: 'lateral' },
      { targetSectionId: 'doc3-ch10-50-jeju', label: '교육규정 제50조 제주 교과과정', direction: 'downstream' },
      { targetSectionId: 'doc3-ch10-50-uljin', label: '교육규정 제50조 울진 교과과정', direction: 'downstream' },
    ],
    keywords: ['A004', '특별허가', '제한사항', '서울지방항공청', '학과장소', '실기장소'],
  },
  {
    id: 'doc2-a005',
    docId: 'doc2',
    chapter: 'PART A. 일반사항',
    code: 'A005',
    title: '면책 및 예외 (Exemptions and Deviations)',
    pdfPage: 12,
    summary: '현행 훈련운영기준상 해당 사항 없음(RESERVED) 항목입니다.',
    content: ['현재 한국항공대학교 비행교육원에 승인된 면책 또는 예외 사항은 없습니다(RESERVED).'],
    links: [{ targetSectionId: 'doc2-a004', label: 'A004 특별허가 및 제한사항', direction: 'lateral' }],
    keywords: ['A005', '면책', '예외', 'RESERVED'],
  },
  {
    id: 'doc2-a006',
    docId: 'doc2',
    chapter: 'PART A. 일반사항',
    code: 'A006',
    title: '설치자 및 관리조직 (Owner and Organizational Structure)',
    pdfPage: 13,
    summary:
      '설치자(학교법인 정석인하학원 · 허희영 총장) 산하 비행교육원장, 항공안전관리실, 교육품질관리팀, 기획총괄팀, 제주·울진비행훈련원 조직 체계를 규정합니다.',
    content: [
      '가. 전문교육기관의 설치자는 학교법인 정석인하학원(한국항공대학교 총장 허희영)이다.',
      '나. 비행교육원장 산하에 항공안전관리실(SMS), 교육품질관리팀(QA), 기획총괄팀을 두고, 현장 훈련 집행을 위해 제주비행훈련원 및 울진비행훈련원을 운영한다.',
    ],
    links: [
      { targetSectionId: 'doc1-cert-overview', label: '지정서 설치자 기재사항', direction: 'upstream' },
      { targetSectionId: 'doc2-a007', label: 'A007 책임관리자', direction: 'lateral' },
      { targetSectionId: 'doc3-ch2-6', label: '교육규정 제6조~제8조 조직도 및 업무분장', direction: 'downstream' },
    ],
    keywords: ['A006', '설치자', '허희영', '조직도', '항공안전관리실', '교육품질관리팀', '기획총괄팀'],
  },
  {
    id: 'doc2-a007',
    docId: 'doc2',
    chapter: 'PART A. 일반사항',
    code: 'A007',
    title: '책임관리자 및 훈련운영기준 서명권자 (Accountable Manager)',
    pdfPage: 14,
    summary:
      '개정 11차(2026.10.27.)에 따라 지정된 책임관리자(김완태 한국항공대학교 비행교육원장)의 자격과 서명 권한을 명시합니다.',
    content: [
      '가. 책임관리자(Accountable Manager) 및 훈련운영기준 서명권자는 한국항공대학교 비행교육원장 김완태(연락처: 02-300-0220)로 한다.',
      '나. 책임관리자는 교육규정, 안전관리시스템(SMS), 품질보증시스템(QA) 및 재정·인력 배분이 국토교통부 기준을 상시 충족하도록 보장할 책임을 진다.',
    ],
    links: [
      { targetSectionId: 'doc2-a002', label: 'A002 책임관리자 정의', direction: 'lateral' },
      { targetSectionId: 'doc3-ch2-8', label: '교육규정 제8조 비행교육원장 임무', direction: 'downstream' },
    ],
    keywords: ['A007', '책임관리자', '김완태', '비행교육원장', '서명권자'],
  },
  {
    id: 'doc2-a008',
    docId: 'doc2',
    chapter: 'PART A. 일반사항',
    code: 'A008',
    title: '분교 (Satellite Training Bases)',
    pdfPage: 15,
    summary:
      '본교(고양) 외 인가된 분교인 제주비행훈련원(정석비행장)과 울진비행훈련원(울진비행장)의 운영 체계 및 분교장(부원장) 지휘 구조를 명시합니다.',
    content: [
      '가. 본교(경기도 고양시 덕양구 항공대학로 76)에서는 항공운항학과 학과이론 및 모의비행훈련장치(SRAA 2025-006) 교육을 수행한다.',
      '나. 제주비행훈련원(제주특별자치도 서귀포시 표선면 정석비행장)은 부원장(분교장) 지휘 하에 학부생 위주 자가용·계기·조종교육증명 실기 및 학과 교육을 수행한다.',
      '다. 울진비행훈련원(경상북도 울진군 기성면 울진비행장)은 부원장(분교장) 지휘 하에 일반·선발훈련생 대상 5개 전문교육과정 및 특별·기타과정을 수행한다.',
    ],
    links: [
      { targetSectionId: 'doc2-a001', label: 'A001 소재지', direction: 'lateral' },
      { targetSectionId: 'doc3-ch1-2', label: '교육규정 제3조 소재지', direction: 'downstream' },
      { targetSectionId: 'doc3-ch2-8', label: '교육규정 제8조 훈련원 부원장 업무', direction: 'downstream' },
    ],
    keywords: ['A008', '분교', '정석비행장', '울진비행장', '부원장'],
  },
  {
    id: 'doc2-a009',
    docId: 'doc2',
    chapter: 'PART A. 일반사항',
    code: 'A009',
    title: '정원 인가 (Authorized Enrollment Quotas)',
    pdfPage: 16,
    summary:
      '제주·울진 분교별 전문교육과정, 특별교육과정, 기타교육과정 연간 정원 및 항공기 연간 최대 가동시간(제주 6,000h / 울진 단발 12,000h·다발 1,000h)을 규정합니다.',
    content: [
      '전문교육기관은 인가된 항공기 대수(대당 연 1,000시간 기준) 및 교관 정원을 초과하지 않는 범위 내에서 아래와 같이 훈련생 정원을 관리하여야 한다.',
      '개정 10차(2025.10.31.)로 야간비행 수탁과정(협약 수요 반영)이 정원 항목에 추가 반영되었다.',
    ],
    tables: [
      {
        caption: '분교 및 과정별 연간 인가 정원 및 가동시간 한도',
        headers: ['구분', '대상 과정', '인가 정원(연간)', '항공기 연간 가동한도'],
        rows: [
          ['제주비행훈련원 (전문)', '학부 자가용(PPL) · 계기(IR)', '75명', '단발 6대 × 1,000h = 6,000h/년'],
          ['제주비행훈련원 (전문)', '조종교육증명(CFI)', '10명', '(단발 가동한도 내 운영)'],
          ['울진비행훈련원 (전문)', '일반 PPL · IR · CPL · 등급한정', '70명', '단발 11대 = 12,000h* / 다발 1대 = 1,000h/년'],
          ['울진비행훈련원 (전문)', '조종교육증명(CFI)', '30명', '(울진 가동한도 내 운영)'],
          ['특별교육과정', '면장전환 (자가용 / 사업용)', '각 20명 (20 / 20)', '훈련운영기준 B002'],
          ['특별교육과정', '비행경력축적 / 자가용 해외위탁', '10명 / 70명', 'Acron Aviation 등 협약'],
          ['기타교육과정', '편입 / 다발등급한정 / 기량유지', '10명 / 30명 / 100명', '훈련운영기준 B003'],
          ['기타교육과정', '야간비행 수탁과정', '협약 수요에 따름', '개정 10차 신설'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-a003', label: 'A003 항공기 대수 현황', direction: 'lateral' },
      { targetSectionId: 'doc3-ch3-14', label: '교육규정 제14조 훈련생의 정원', direction: 'downstream' },
      { targetSectionId: 'doc3-ch6-25', label: '교육규정 제25조 교육시간 제한', direction: 'downstream' },
    ],
    keywords: ['A009', '정원', '75명', '70명', '6000시간', '12000시간', '야간비행'],
  },
  {
    id: 'doc2-a010',
    docId: 'doc2',
    chapter: 'PART A. 일반사항',
    code: 'A010',
    title: '보증보험 가입 (Surety / Insurance)',
    pdfPage: 18,
    summary:
      '울진 일반과정 훈련생 학습비 보호를 위한 보증보험 가입 의무와 제주 학부과정(학교법인 재단 책임)의 구분 기준을 명시합니다.',
    content: [
      '가. 울진비행훈련원 일반 유료 과정의 경우 관계 법령에 따라 훈련생의 납입 교육비 반환을 보장하는 보증보험에 가입한다.',
      '나. 제주비행훈련원은 한국항공대학교 항공운항학과 정규 학부 교육과정의 일환으로 학교법인 정석인하학원이 재정적 책임을 부담한다.',
    ],
    links: [
      { targetSectionId: 'doc3-ch5-22', label: '교육규정 제22조·제23조 보증보험 및 학습비 반환', direction: 'downstream' },
    ],
    keywords: ['A010', '보증보험', '학습비 반환', '울진', '제주'],
  },
  {
    id: 'doc2-a012',
    docId: 'doc2',
    chapter: 'PART A. 일반사항',
    code: 'A012',
    title: '실기시험관 (Designated Practical Examiners)',
    pdfPage: 19,
    summary:
      '항공안전법 시행규칙 별표 12 기준에 따른 실기시험관 자격, 2차 재시험 제한, 및 www.kaa.atims.kr 15일 이내 변동 보고 의무를 규정합니다.',
    content: [
      '가. 실기시험관은 「항공안전법 시행규칙」 별표 12의 자격요건을 충족한 자 중에서 지정·운영한다.',
      '나. 실기평가 불합격자에 대한 재시험은 최대 2차 재시험까지 제한하며, 세부 절차는 교육규정 제7장(평가계획)에 따른다.',
      '다. 실기시험관의 임명·해임 등 신상 변동이 발생한 경우 변동일로부터 15일 이내에 항공안전정보시스템(www.kaa.atims.kr)을 통해 국토교통부에 보고하여야 한다.',
    ],
    links: [
      { targetSectionId: 'doc2-a026', label: 'A026 보고 의무 (ATIMS)', direction: 'lateral' },
      { targetSectionId: 'doc3-ch2-9', label: '교육규정 제9조 실기시험관 경력 요건', direction: 'downstream' },
      { targetSectionId: 'doc3-ch7-31', label: '교육규정 제31조 재평가 및 2차 재시험 제한', direction: 'downstream' },
    ],
    keywords: ['A012', '실기시험관', '별표 12', '2차 재시험', 'kaa.atims.kr', '15일'],
  },
  {
    id: 'doc2-a013',
    docId: 'doc2',
    chapter: 'PART A. 일반사항',
    code: 'A013',
    title: '교관 및 평가 (Instructors and Proficiency Checks)',
    pdfPage: 20,
    summary:
      '비행교관의 임용 요건 및 매 1년마다 실시하는 정기 구술·기량평가(정기 표준화 심사) 의무를 명시합니다.',
    content: [
      '가. 모든 학과교관 및 비행실기교관은 교육규정 제9조에서 정한 자격요건을 갖추고 제10조의 신입 교관 임용교육을 수료하여야 한다.',
      '나. 비행교관은 매 1년(12개월)마다 주임교관 또는 실기시험관으로부터 정기 구술평가 및 비행기량평가를 수검하여 교관 자격을 유지하여야 한다.',
    ],
    links: [
      { targetSectionId: 'doc2-e001', label: 'E001 품질보증시스템 연 1회 교관평가', direction: 'lateral' },
      { targetSectionId: 'doc3-ch2-10', label: '교육규정 제10조 신입 비행교관 임용교육', direction: 'downstream' },
      { targetSectionId: 'doc3-ch8-34', label: '교육규정 제34조 교관 평가', direction: 'downstream' },
      { targetSectionId: 'doc4-app6-1', label: '부록 6 비행교관 임용과정', direction: 'downstream' },
    ],
    keywords: ['A013', '교관 평가', '매 1년', '구술평가', '기량평가'],
  },
  {
    id: 'doc2-a015',
    docId: 'doc2',
    chapter: 'PART A. 일반사항',
    code: 'A015',
    title: '모의비행장치 인정 (Flight Simulators - FFS)',
    pdfPage: 21,
    summary: 'Full Flight Simulator(모의비행장치) 관련 항목으로 현재 해당 사항 없음(RESERVED)입니다.',
    content: ['모의비행장치(FFS) 인가 사항은 현재 RESERVED이며, 비행훈련장치(FTD/RTD)는 A016에서 인가·관리한다.'],
    links: [{ targetSectionId: 'doc2-a016', label: 'A016 비행훈련장치(FTD) 인정', direction: 'lateral' }],
    keywords: ['A015', '모의비행장치', 'RESERVED'],
  },
  {
    id: 'doc2-a016',
    docId: 'doc2',
    chapter: 'PART A. 일반사항',
    code: 'A016',
    title: '비행훈련장치 인정 (Flight Training Devices - FTD / RTD)',
    pdfPage: 22,
    summary:
      '본교(1대), 제주(1대), 울진(4대)에 인가된 총 6대의 비행훈련장치(FTD/RTD) 지정번호·등급·기종을 명시합니다.',
    content: [
      '본교 및 분교에서 교육·평가·기량유지 목적으로 활용하는 인가 비행훈련장치(FTD/RTD)는 아래 표와 같다. 개정 9차(2025.04.28.)로 본교 SRAA 2025-006 및 울진 BRAA 2025-001A가 반영되었다.',
    ],
    tables: [
      {
        caption: '인가 비행훈련장치(FTD / RTD) 현황 (총 6대)',
        headers: ['소재지', '지정번호', '기종 / 제작사', '인정 등급', '비고'],
        rows: [
          ['본교 (고양)', 'SRAA 2025-006', 'Frasca / C172S', '기본 (Basic)', '서울지방항공청 인정'],
          ['제주비행훈련원', 'SRAA 2015-010', 'C172S FTD', 'FTD 6등급', '계기·비정상절차 훈련'],
          ['울진비행훈련원', 'BRAA 2013-002', 'DA-42NG FTD', 'FTD 5등급', '다발·계기 훈련'],
          ['울진비행훈련원', 'BRAA 2024-001A', 'Mentor', '기본 (Basic)', '부산지방항공청 인정'],
          ['울진비행훈련원', 'BRAA 2018-008', 'C172S FTD', 'FTD 5등급', '계기·사업용·교관훈련'],
          ['울진비행훈련원', 'BRAA 2025-001A', 'RTD', '기본 (Basic)', '개정 9차 반영'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc3-ch9-48', label: '교육규정 제48조 Simulator 운영', direction: 'downstream' },
      { targetSectionId: 'doc4-app1-2', label: '부록 1-2 Abnormal SIM 훈련', direction: 'downstream' },
      { targetSectionId: 'doc4-app2-2', label: '부록 2-2 계기 FTD 훈련', direction: 'downstream' },
    ],
    keywords: ['A016', 'FTD', 'RTD', 'SRAA 2025-006', 'SRAA 2015-010', 'BRAA 2013-002', 'BRAA 2018-008'],
  },
  {
    id: 'doc2-a025',
    docId: 'doc2',
    chapter: 'PART A. 일반사항',
    code: 'A025',
    title: '지정된 기록관리 시스템 (Record Keeping System)',
    pdfPage: 24,
    summary:
      '훈련생 5대 기록 및 교관·실기시험관 자격 기록의 10년 의무 보관과 침수·화재 방지 보관시설 요건을 규정합니다.',
    content: [
      '가. 훈련생 기록(입과·출석·학과성적·비행실기평가·수료 및 비행경력증명) 및 교관·실기시험관 자격·평가 기록은 최소 10년간 보존하여야 한다.',
      '나. 기록 보관소는 침수 및 화재 방지시설을 갖춘 전용 문서고(캐비닛)와 전산 백업 시스템을 병행 운영하며 대외비로 관리한다.',
    ],
    links: [
      { targetSectionId: 'doc3-ch3-19', label: '교육규정 제19조 교육자료의 보관', direction: 'downstream' },
      { targetSectionId: 'doc3-forms', label: '교육규정 별지 1·2 (이수/비행경력증명서)', direction: 'downstream' },
    ],
    keywords: ['A025', '기록관리', '10년 보관', '대외비', '침수 화재 방지'],
  },
  {
    id: 'doc2-a026',
    docId: 'doc2',
    chapter: 'PART A. 일반사항',
    code: 'A026',
    title: '보고 (Reporting Requirements)',
    pdfPage: 25,
    summary:
      '항공안전정보시스템(www.kaa.atims.kr)을 통한 입과·수료·변동사항 보고 및 2년 이상 과정 미운영 시 보고 의무를 규정합니다.',
    content: [
      '가. 전문교육기관은 훈련생의 입과·수료·중도탈락 및 교관·실기시험관 변동사항을 www.kaa.atims.kr에 정해진 기한 내에 보고한다.',
      '나. 인가된 교육과정을 2년 이상 연속하여 미운영하는 경우 지체 없이 국토교통부장관에게 사유를 보고하여야 한다.',
    ],
    links: [
      { targetSectionId: 'doc2-a012', label: 'A012 실기시험관 15일 이내 보고', direction: 'lateral' },
      { targetSectionId: 'doc3-ch3-17', label: '교육규정 제17조 학사보고 (7일/10일)', direction: 'downstream' },
    ],
    keywords: ['A026', '보고', 'kaa.atims.kr', '2년 이상 미운영'],
  },
  {
    id: 'doc2-b001',
    docId: 'doc2',
    chapter: 'PART B. 교육과정 및 훈련계약',
    code: 'B001',
    title: '전문교육과정 (Approved Training Courses)',
    pdfPage: 26,
    summary:
      '지정서상 5개 전문교육과정(b 자가용, c 계기, d 사업용, e 등급한정추가, f 조종교육증명)의 법정 학과·실기 최소시간 및 수(위)탁 기준을 명시합니다.',
    content: [
      '전문교육기관 지정서에 등재된 5개 정규 과정별 인가 이수시간은 아래와 같으며, 교육규정 제50조의 훈련원별 편성시간 및 부록 1~5의 세부 실라버스로 시행된다.',
      '개정 11차(2026.10.27.)에 따라 자가용과정(b)의 타 전문교육기관 수(위)탁 교육 운영 근거가 명시되었다.',
    ],
    tables: [
      {
        caption: 'B001 전문교육과정별 인가 기준표',
        headers: ['항목', '과정명', '운영 분교', '인가 학과시간', '인가 실기시간', '비고 / 부록 연계'],
        rows: [
          ['B001.b', '자가용 조종사과정 (PPL)', '제주 / 울진', '180시간 이상', '35시간 이상', '타 전문교육기관 수(위)탁 포함 · 부록 1'],
          ['B001.c', '계기비행증명과정 (IR)', '제주 / 울진', '70시간 이상', '40시간 이상', '부록 2'],
          ['B001.d', '사업용 조종사과정 (CPL)', '울진', '510시간 [510-(180)=330]', '150시간 [150-(35)=115]', '자가용 보유자 차감 적용 · 부록 3'],
          ['B001.e', '조종사 등급한정 추가과정 (MEL)', '울진', '20시간 이상', '10시간 이상', '육상다발 DA-42NG · 부록 4'],
          ['B001.f', '조종교육증명과정 (CFI)', '제주 / 울진', '135시간 이상', '15시간 이상', '입과/수료 총비행 230h 이상 요건 · 부록 5'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc1-cert-courses', label: '지정서 5개 인가 교육과정', direction: 'upstream' },
      { targetSectionId: 'doc3-ch10-50-jeju', label: '교육규정 제50조 제주 교과과정', direction: 'downstream' },
      { targetSectionId: 'doc3-ch10-50-uljin', label: '교육규정 제50조 울진 교과과정', direction: 'downstream' },
      { targetSectionId: 'doc4-app1-1', label: '부록 1 자가용과정', direction: 'downstream' },
      { targetSectionId: 'doc4-app2-1', label: '부록 2 계기과정', direction: 'downstream' },
      { targetSectionId: 'doc4-app3-1', label: '부록 3 사업용과정', direction: 'downstream' },
      { targetSectionId: 'doc4-app4-1', label: '부록 4 등급한정 추가과정', direction: 'downstream' },
      { targetSectionId: 'doc4-app5-1', label: '부록 5 조종교육증명과정', direction: 'downstream' },
    ],
    keywords: ['B001', '전문교육과정', '자가용', '계기', '사업용', '등급한정', '조종교육증명', '230시간'],
  },
  {
    id: 'doc2-b002',
    docId: 'doc2',
    chapter: 'PART B. 교육과정 및 훈련계약',
    code: 'B002',
    title: '특별교육과정 (Special Training Courses)',
    pdfPage: 33,
    summary:
      '외국면장전환과정(자가용/사업용), 비행경력축적과정, 자가용 해외위탁과정(Acron Aviation), 육상다발 국내위탁과정(초당대/극동대/한항전)을 규정합니다.',
    content: [
      '가. 외국자격 면장전환과정: 외국 조종사 면장 소지자의 국내 전환을 위해 자가용(학과 10h / 실기 10h) 및 사업용(학과 10h / 실기 10h) 전환 교육을 운영한다.',
      '나. 비행경력축적과정: 항공사 입사 등 비행경력 보완을 위해 학과 60h 및 실기 30~130h 범위로 운영한다.',
      '다. 자가용 해외위탁과정: 미국 Acron Aviation Academy(CTS-24-C-4836)와의 위탁훈련 계약을 통해 운영한다.',
      '라. 육상다발 국내위탁과정: 초당대학교, 극동대학교, 한국항공직업전문학교와의 협약에 따라 육상다발 실기 10시간 과정을 위탁 운영한다.',
    ],
    links: [
      { targetSectionId: 'doc2-b004', label: 'B004 훈련계약 인정 및 제한사항', direction: 'lateral' },
      { targetSectionId: 'doc3-ch10-51', label: '교육규정 제51조 특별교육과정', direction: 'downstream' },
    ],
    keywords: ['B002', '특별교육과정', '면장전환', '비행경력축적', '해외위탁', 'Acron', '육상다발 위탁'],
  },
  {
    id: 'doc2-b003',
    docId: 'doc2',
    chapter: 'PART B. 교육과정 및 훈련계약',
    code: 'B003',
    title: '기타교육과정 (Other Training Courses)',
    pdfPage: 37,
    summary:
      '편입과정(2/3 이내 인정), 기량유지과정(일반 4h/6h, 심화 24h/20·40·60h), 야간비행 수탁과정(자가용 3h/2h, 사업용 5h/5h)을 규정합니다.',
    content: [
      '가. 편입과정: 타 인가 전문교육기관에서 이수한 교육시간의 2/3 이내 범위에서 학과 및 실기 시간을 인정하여 잔여 과정을 이수하도록 한다.',
      '나. 기량유지과정: 면장 소지자 등의 조종기량 유지를 위해 일반과정(학과 4h / 실기 6h)과 심화과정(학과 24h / 실기 20·40·60h)을 운영한다.',
      '다. 야간비행 수탁과정(개정 10차 신설): 타 전문교육기관과 협약하여 자가용 야간(학과 3h / 실기 2h) 및 사업용 야간(학과 5h / 실기 5h) 수탁교육을 실시한다.',
    ],
    links: [
      { targetSectionId: 'doc3-ch3-13', label: '교육규정 제13조 훈련생 편입기준', direction: 'downstream' },
      { targetSectionId: 'doc3-ch10-52', label: '교육규정 제52조 기타교육과정', direction: 'downstream' },
    ],
    keywords: ['B003', '기타교육과정', '편입', '2/3', '기량유지', '야간비행 수탁'],
  },
  {
    id: 'doc2-b004',
    docId: 'doc2',
    chapter: 'PART B. 교육과정 및 훈련계약',
    code: 'B004',
    title: '훈련계약 인정 및 제한사항 (Training Contracts)',
    pdfPage: 41,
    summary:
      '위·수탁 훈련계약 현황(Acron Aviation Academy, 초당대, 극동대, 한항전)과 매년 1회 계약·품질 심사 의무를 규정합니다.',
    content: [
      '가. 전문교육기관은 국토교통부에 보고·승인된 아래 위·수탁 훈련계약 기관에 한하여 상호 협약 교육을 시행할 수 있다.',
      '나. 교육품질관리팀은 계약 기관의 훈련시설·교관·항공기 안전 및 교범 준수 여부를 매년 1회 이상 정기 심사하여야 한다.',
    ],
    tables: [
      {
        caption: '인가된 위·수탁 훈련계약 현황',
        headers: ['협약 기관명', '협약/승인 일자 및 번호', '대상 과정', '품질심사 주기'],
        rows: [
          ['Acron Aviation Academy (미국)', 'CTS-24-C-4836', '자가용 조종사 해외위탁과정', '연 1회 이상'],
          ['초당대학교', '2024-04-22 협약', '육상다발 국내위탁과정 (10h)', '연 1회 이상'],
          ['극동대학교', '2024-07-29 협약', '육상다발 국내위탁과정 (10h)', '연 1회 이상'],
          ['한국항공직업전문학교 (한항전)', '2024-07-29 협약', '육상다발 국내위탁과정 (10h)', '연 1회 이상'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-b002', label: 'B002 특별교육과정', direction: 'lateral' },
      { targetSectionId: 'doc2-e001', label: 'E001 위·수탁 품질보증 심사', direction: 'lateral' },
    ],
    keywords: ['B004', '훈련계약', 'CTS-24-C-4836', '초당대', '극동대', '한항전', '연 1회 심사'],
  },
  {
    id: 'doc2-d001',
    docId: 'doc2',
    chapter: 'PART D. 항공기 정비',
    code: 'D001 · D073',
    title: '항공기 정비 요건 및 검사 프로그램 (Aircraft Maintenance & Inspection)',
    pdfPage: 43,
    summary:
      'C-172R, C-172S, DA-42NG 항공기 정비 요건(AMM-5 기준) 및 기종별 승인된 항공기 검사 프로그램(D073) 일자를 명시합니다.',
    content: [
      '가. D001 항공기 정비 요건: 인가된 모든 훈련항공기(C-172R, C-172S, DA-42NG)는 제작사 정비교범(AMM-5 등) 및 감항성 개선지시(AD)에 따라 정비한다. (D002~D071, D095~D096은 RESERVED)',
      '나. D073 항공기 검사 프로그램 승인 내역: C-172R(2009.10.16. 승인), C-172S(2011.05.17. 승인), DA-42NG(2012.07.27. 승인) 검사 프로그램에 따라 50시간·100시간·연간 정시점검을 실시한다.',
    ],
    links: [
      { targetSectionId: 'doc2-a003', label: 'A003 인가 항공기 18대 현황', direction: 'lateral' },
      { targetSectionId: 'doc3-ch9-43', label: '교육규정 제43조 비행 전 지상절차(항공일지 확인)', direction: 'downstream' },
    ],
    keywords: ['D001', 'D073', '항공기 정비', 'AMM-5', '검사 프로그램', 'C-172R', 'C-172S', 'DA-42NG'],
  },
  {
    id: 'doc2-e001',
    docId: 'doc2',
    chapter: 'PART E. 품질보증시스템',
    code: 'E001',
    title: '품질보증시스템 (Quality Assurance System)',
    pdfPage: 48,
    summary:
      '품질보증시스템의 구성요건(a~h), 연 1회 교관 품질평가, 내부 품질심사 및 위·수탁 과정 품질보증 책임을 규정합니다.',
    content: [
      '가. 전문교육기관은 훈련운영기준 및 교육규정의 지속적 준수를 검증하기 위해 독립된 교육품질관리팀을 중심으로 품질보증시스템(a~h)을 운영한다.',
      '나. 연 1회 이상 전 분교(본교·제주·울진) 및 위·수탁 협약기관을 대상으로 내부 품질심사와 교관 품질평가를 실시하고, 시정조치 결과를 책임관리자에게 보고한다.',
      '다. 개정 10차(2025.10.31.)에 따라 야간비행 등 위·수탁 교육과정에 대한 품질보증 검증 항목이 강화되었다.',
    ],
    links: [
      { targetSectionId: 'doc2-a013', label: 'A013 정기 교관 평가', direction: 'lateral' },
      { targetSectionId: 'doc2-b004', label: 'B004 협약기관 품질심사', direction: 'lateral' },
      { targetSectionId: 'doc3-ch8-32', label: '교육규정 제32조~제35조 품질관리 및 심사', direction: 'downstream' },
    ],
    keywords: ['E001', '품질보증시스템', '품질심사', '교관품질평가', '위수탁 품질보증'],
  },
];
