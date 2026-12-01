import { EbookSection } from '../types/ebook';

export const DOC4_PART2: EbookSection[] = [
  {
    id: 'doc4-app4-1',
    docId: 'doc4',
    chapter: '부록 4. 조종사 등급한정 추가과정 (DA-42NG MEL)',
    code: '부록 4-1',
    title: '다발등급한정 추가과정 학과교육 운영계획서 (32h · DA-42NG)',
    pdfPage: 179,
    summary:
      '울진비행훈련원 Diamond DA-42NG(HL2035) 육상다발 등급한정 추가과정의 학과 32시간(항공기일반 12, 항공기조종법 18, 시험 2) 세부 과목 운영계획을 수록합니다.',
    content: [
      '부록 4-1은 단발 조종사 자격 소지자가 육상다발 항공기(Diamond DA-42NG)를 안전하게 운항하기 위한 쌍발 디젤엔진(Austro Engine E4), FADEC 전자제어, 정속 가변피치 프로펠러 계통 및 단발 부작동(OEI) 공기역학을 학습하는 32시간 학과 과정이다.',
    ],
    tables: [
      {
        caption: '부록 4-1 다발등급한정 추가과정 학과 과목표 (32h)',
        headers: ['과목명', '시간', '세부 교육 내용'],
        rows: [
          ['1. 항공기 일반 (DA-42NG Systems)', '12시간', '기체구조·복합재, Austro E4 디젤엔진·FADEC ECU A/B, 연료·냉각·전기(28V DC)·제빙(TKS)·G1000 항전계통'],
          ['2. 항공기 조종법 (Multi-Engine & OEI)', '18시간', '쌍발 공기역학(P-factor/Critical Engine), Vmc 결정요인, Vyse(Blue Line)/Vxse, OEI 상승·선회·접근 성능 및 비상절차'],
          ['3. 학과 시험', '2시간', 'DA-42NG 기종 및 다발조종법 필기평가'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc1-cert-courses', label: '지정서 조종사 등급한정 추가과정', direction: 'upstream' },
      { targetSectionId: 'doc2-a003', label: '훈련운영기준 A003 DA-42NG (HL2035)', direction: 'upstream' },
      { targetSectionId: 'doc2-b001', label: '훈련운영기준 B001.e (20h/10h)', direction: 'upstream' },
      { targetSectionId: 'doc4-app4-2', label: '부록 4-2 다발등급한정 실기 (10h+FTD 3h)', direction: 'lateral' },
    ],
    keywords: ['부록 4-1', 'DA-42NG', 'MEL', '32시간', 'FADEC', 'Vmc', 'OEI'],
  },
  {
    id: 'doc4-app4-2',
    docId: 'doc4',
    chapter: '부록 4. 조종사 등급한정 추가과정 (DA-42NG MEL)',
    code: '부록 4-2',
    title: '다발등급한정 추가과정 실기 총괄표 (10h + FTD 3.0h · Lesson 1~7)',
    pdfPage: 184,
    summary:
      'BRAA 2013-002 FTD 3.0시간 선행 훈련과 HL2035 실항공기 Lesson 1~7(10.0시간) 및 Oral Check를 통해 Vmc Demo, OEI 계기접근·착륙 및 최종실기평가를 수행합니다.',
    content: [
      '실기 훈련 진입 전 BRAA 2013-002 DA-42NG FTD(5등급) 3.0시간 동안 엔진고장 식별·확인·페더링·체크리스트 수행 및 비상절차를 안전하게 숙달한 후, 실항공기(HL2035) Lesson 1~7 및 구술·최종평가에 임한다.',
    ],
    tables: [
      {
        caption: '부록 4-2 DA-42NG FTD(3.0h) 및 실기 Lesson 1~7 구성',
        headers: ['구분 / Lesson', '시간', '핵심 실기 훈련 내용 (MEL PTS)'],
        rows: [
          ['FTD Session 1 ~ 2', 'FTD 3.0h', 'DA-42NG Normal/Abnormal Start, Engine Failure during T/O & Cruise, Feathering, OEI ILS/RNAV Approach'],
          ['Lesson 1 ~ 2', 'AC 2.8h', '기종 관숙, 정상·단거리·측풍 이착륙, Steep Turns, Slow Flight & Stalls'],
          ['Lesson 3 ~ 5', 'AC 4.2h', 'Vmc Demonstration, Drag Demonstration, OEI Maneuvering & Shutdown/Restart at Safe Altitude, Emergency Descent'],
          ['Lesson 6 ~ 7 + Oral CHK', 'AC 3.0h', 'OEI Precision/Non-Precision Approach & Landing, Go-around, Oral Check & 최종 등급한정 실기평가'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-a016', label: '훈련운영기준 A016 BRAA 2013-002 FTD', direction: 'upstream' },
      { targetSectionId: 'doc3-ch10-50-uljin', label: '교육규정 제50조 울진 등급한정과정', direction: 'upstream' },
      { targetSectionId: 'doc4-app5-1', label: '다음 과정: 부록 5 조종교육증명과정', direction: 'lateral' },
    ],
    keywords: ['부록 4-2', 'Lesson 1~7', 'FTD 3.0h', 'BRAA 2013-002', 'HL2035', 'Vmc Demo'],
  },
  {
    id: 'doc4-app5-1',
    docId: 'doc4',
    chapter: '부록 5. 조종교육증명과정 (CFI)',
    code: '부록 5-1',
    title: '조종교육증명과정 학과교육 운영계획서 (141h)',
    pdfPage: 199,
    summary:
      '조종교육증명과정 학과 141시간(항공법규 10, 사업용복습 40, 교육심리학 50, 교육방법 24, 비행안전이론 5, 인적수행능력 5, 시험 7)의 과목별 운영계획을 수록합니다.',
    content: [
      '부록 5-1은 예비 비행교관으로서 훈련생의 학습심리를 이해하고, 효율적인 지상강의 및 공중 시범 교수법을 구사하며, 사업용 조종사 지식을 타인에게 정확히 전달할 수 있는 전문 교육 역량을 배양한다.',
    ],
    tables: [
      {
        caption: '부록 5-1 조종교육증명과정 학과 과목 배정표 (141h)',
        headers: ['과목명', '시간', '세부 교육 내용'],
        rows: [
          ['1. 항공법규', '10시간', '조종교육증명 업무범위, 훈련기록 유지(A025), 단독비행 승인(Endorsement) 법적 책임, 전문교육기관 규정'],
          ['2. 사업용 복습 (Technical Subjects Review)', '40시간', '공기역학·비행계통·항법·기상·성능·W&B·운항절차의 교관 수준 강의 교안 구성'],
          ['3. 교육심리학 (FOI: Fundamentals of Instructing)', '50시간', '학습이론, 인간행동·방어기제, 효과적 의사소통, 동기유발, 성인학습 및 평가원리'],
          ['4. 교육방법 (Teaching Methods)', '24시간', '강의법, 브리핑·디브리핑 기법, 공중 시범 및 설명(Tell & Show), 학생 오류 교정(Error Correction)'],
          ['5. 비행안전이론', '5시간', '교관의 안전선도, 스핀·실속·착륙사고 예방, SMS 위험관리'],
          ['6. 인적수행능력 (Human Factors)', '5시간', '교관 피로관리(제25조), 상황인식, ADM/TEM 지도법'],
          ['7. 학과 시험', '7시간', '필기평가 및 모의강의(Practice Teaching) 평가'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc1-cert-courses', label: '지정서 조종교육증명과정', direction: 'upstream' },
      { targetSectionId: 'doc2-b001', label: '훈련운영기준 B001.f (230h 요건)', direction: 'upstream' },
      { targetSectionId: 'doc4-app5-2', label: '부록 5-2 조종교육증명 실기 (Stage 1~3)', direction: 'lateral' },
    ],
    keywords: ['부록 5-1', '조종교육증명', 'CFI', '141시간', '교육심리학 50', 'FOI'],
  },
  {
    id: 'doc4-app5-2',
    docId: 'doc4',
    chapter: '부록 5. 조종교육증명과정 (CFI)',
    code: '부록 5-2',
    title: '조종교육증명과정 실기 총괄표 (20.5h + FTD 8.0h · Stage 1~3 Lesson 1~18)',
    pdfPage: 208,
    summary:
      '총 실기 20.5h + FTD 8.0h 체계로 Stage 1~3(Lesson 1~18 + Oral CHK 1~3)에 걸쳐 우측 조종석 비행조종 및 동시 설명(Demonstrate & Explain) 능력을 훈련합니다.',
    content: [
      'Stage 1 (FTD 8.0h + 우측석 기초 Lesson 1~6 + Oral CHK 1): 우측 조종석(Right Seat) 착석 시야·조종감각 적응, FTD 계기교수법 및 지상모의브리핑(Oral CHK 1)을 수행한다.',
      'Stage 2 (Lesson 7~13 + Oral CHK 2): 자가용·사업용 전 기동(Slow Flight, Stalls, Steep Turns, Chandelles, Lazy Eights, Eights-on-Pylons, Power-off 180°)을 우측석에서 시범 보이며 동시 설명하고 학생의 전형적 오류를 교정(Error Correction)한다.',
      'Stage 3 (Lesson 14~18 + Oral CHK 3): 비정상·비상상황 대처 지도, 장주·측풍 이착륙 교정, 종합 모의강의·실기 및 최종실기평가(Oral CHK 3 + Final Check)를 수행한다.',
    ],
    tables: [
      {
        caption: '부록 5-2 조종교육증명 실기 Stage 1~3 (Lesson 1~18) 구성',
        headers: ['단계', 'Lesson / 시간', '핵심 훈련 내용'],
        rows: [
          ['Stage 1', 'FTD 8.0h + Lesson 1 ~ 6 + Oral CHK 1', '우측석 기본조종 및 이착륙 적응, FTD 계기지도법, FOI·기술과목 구술 시연'],
          ['Stage 2', 'Lesson 7 ~ 13 + Oral CHK 2', 'PPL/CPL 전 기동 Demonstrate & Explain, 실속·스핀 인지 및 회복 지도, 오류 분석 및 교정'],
          ['Stage 3', 'Lesson 14 ~ 18 + Oral CHK 3', '비상상황·이착륙 집중 교정, 종합 교육비행 시연 및 수료 최종실기평가 (총비행 230h 충족 확인)'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-b001', label: '훈련운영기준 B001.f (230h 요건)', direction: 'upstream' },
      { targetSectionId: 'doc3-ch10-50-jeju', label: '교육규정 제50조 제주·울진 CFI 과정', direction: 'upstream' },
      { targetSectionId: 'doc4-app6-1', label: '다음 과정: 부록 6 비행교관 임용과정', direction: 'lateral' },
    ],
    keywords: ['부록 5-2', 'Lesson 1~18', '20.5h', 'FTD 8.0h', '우측석', 'Oral CHK 1~3'],
  },
  {
    id: 'doc4-app6-1',
    docId: 'doc4',
    chapter: '부록 6. 비행교관 임용과정',
    code: '부록 6-1',
    title: '신입 비행교관 임용과정 학과교육 (단발 22h · 다발 24h)',
    pdfPage: 243,
    summary:
      '교육규정 제10조에 따른 신입 비행교관 임용 학과교육으로서, 단발(C172R/S) 교관 22시간 및 다발(DA-42NG) 교관 24시간 표준화 커리큘럼을 수록합니다.',
    content: [
      '부록 6-1은 신규 임용되는 비행실기교관 및 인턴교관이 한국항공대학교 비행교육원의 훈련운영기준, 교육규정(제9조~제11조·제25조·제36조~제48조), 분교별 공역/장주 SOP, 평가표준(제7장), SMS 보고체계 및 기종별 비정상절차를 완벽히 숙지하도록 편성된 임용 학과과정이다.',
    ],
    tables: [
      {
        caption: '부록 6-1 신입 비행교관 임용 학과시간 배정 (단발 22h / 다발 24h)',
        headers: ['교육 영역', '단발 (C172R/S)', '다발 (DA-42NG)', '주요 강의 내용'],
        rows: [
          ['교육원 규정 · SOP · 학사/평가', '8시간', '8시간', '훈련운영기준·교육규정(제25조/제38조/제46조), IPQC·일일평가 작성, 브리핑 표준'],
          ['SMS 안전 · 공역 및 기상제한', '6시간', '6시간', '정석/울진 공역·장주 절차, 단독비행 기상제한, 안전보고(SMS), 비상대응'],
          ['기종 계통 · 비정상절차 · 교수법', '8시간', '10시간', 'C172 또는 DA-42NG(FADEC/OEI/Vmc) 특화 지도법 및 오류 교정 사례'],
          ['합계', '22시간', '24시간', '교육규정 제10조 학과 기준 충족'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-a013', label: '훈련운영기준 A013 교관 및 평가', direction: 'upstream' },
      { targetSectionId: 'doc3-ch2-9', label: '교육규정 제9조 비행교관 자격요건', direction: 'upstream' },
      { targetSectionId: 'doc3-ch2-10', label: '교육규정 제10조 신입 비행교관 임용교육', direction: 'upstream' },
      { targetSectionId: 'doc4-app6-2', label: '부록 6-2 비행교관 임용 실기교육', direction: 'lateral' },
    ],
    keywords: ['부록 6-1', '비행교관 임용', '단발 22h', '다발 24h', '표준화'],
  },
  {
    id: 'doc4-app6-2',
    docId: 'doc4',
    chapter: '부록 6. 비행교관 임용과정',
    code: '부록 6-2',
    title: '신입 비행교관 임용과정 실기교육 (단발 IFR/VFR · 다발 Lesson 1~13)',
    pdfPage: 259,
    summary:
      '교육규정 제10조의 단발(IFR 8h+2h · VFR 12h 포함 총 32h 체계) 및 다발(실기 27h+FTD 3h 포함 총 69.5h 체계) 신입 교관 실기 Lesson과 최종 임용평가를 수록합니다.',
    content: [
      '가. 단발 비행교관 임용 실기 (제10조 총 32h[14+8+6+4] 연계 · 부록 6-2 IFR 8h+2h / VFR 12h):',
      '  - IFR 실기 (Lesson 1~5, 8h+2h): 계기비행 지도 표준화, Holding/ILS/RNAV/Partial Panel 접근 중 훈련생 오류 교정 시범.',
      '  - VFR 실기 (Lesson 1~5 + Evaluation, 12h): 우측석 장주·이착륙·실속·비상절차·Solo 전 점검 지도 및 주임교관/평가관 최종 임용평가(Evaluation).',
      '나. 다발 비행교관 임용 실기 (제10조 총 69.5h[27+18+9.5+9+5.5] 연계 · 부록 6-2 실기 27h+FTD 3h):',
      '  - DA-42NG FTD(3h) 및 실항공기 Lesson 1~13 + Evaluation을 통해 우측석 OEI 긴급조치 지도, Vmc Demo 안전마진 통제, 다발 계기접근 지도 및 최종 임용평가를 이수한다.',
    ],
    tables: [
      {
        caption: '부록 6-2 단발 · 다발 신입 비행교관 임용 실기 레슨 구성',
        headers: ['과정 트랙', 'Lesson 범위', '편성 시간', '핵심 평가 사항'],
        rows: [
          ['단발 · IFR', 'IFR Lesson 1 ~ 5', '8h + 2h', '계기 스캔 지도, 비정밀/정밀접근, 실패접근 지도 표준화'],
          ['단발 · VFR', 'VFR Lesson 1 ~ 5 + Evaluation', '12h (제10조 총 32h 체계)', '우측석 전 기동 시범·설명, 학생 실수 개입 타이밍, 최종 임용평가'],
          ['다발 (DA-42NG)', 'FTD 3h + Lesson 1 ~ 13 + Evaluation', '실기 27h + FTD 3h (제10조 69.5h 체계)', '우측석 OEI/페더링 지도, Vmc 안전통제, 다발 IFR 지도 및 최종 임용평가'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc3-ch2-10', label: '교육규정 제10조 신입 비행교관 임용시간 기준', direction: 'upstream' },
      { targetSectionId: 'doc2-a013', label: '훈련운영기준 A013 매 1년 정기평가', direction: 'upstream' },
    ],
    keywords: ['부록 6-2', 'IFR Lesson 1~5', 'VFR Lesson 1~5', 'Lesson 1~13', 'Evaluation', '임용평가'],
  },
];
