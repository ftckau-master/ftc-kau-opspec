import { EbookSection } from '../types/ebook';

export const DOC4_SECTIONS: EbookSection[] = [
  {
    id: 'doc4-app1-1',
    docId: 'doc4',
    chapter: '부록 1. 자가용 조종사과정 (PPL)',
    code: '부록 1-1',
    title: '자가용과정 학과교육 과목 운영계획서 (180h / 215h)',
    pdfPage: 4,
    summary:
      '자가용 조종사과정의 법정 학과 180시간(항공법규 15, 공중항법 45, 공중기상 30, 비행이론 45, 항공교통통신정보업무 40, 시험 5)의 과목별 강의계획서입니다.',
    content: [
      '부록 1-1은 자가용 조종사로서 VFR 항공기 운항에 필수적인 법규·항법·기상·비행원리·통신절차 지식을 체계적으로 교육하기 위한 과목별 운영계획서를 수록한다.',
      '제주비행훈련원은 별지 3에 따라 항공운항학과 전공(722h)과 연계하여 이수하며, 울진비행훈련원은 편성 학과 215시간 체계에 따라 전 과목을 직접 강의·평가한다.',
    ],
    tables: [
      {
        caption: '부록 1-1 자가용과정 학과과목 배정표 (법정 180h 기준)',
        headers: ['순번', '교과목명', '법정 시수', '주요 교육 내용', '평가 방법'],
        rows: [
          ['1', '항공법규 (Aviation Law)', '15시간', '항공안전법, 비행규칙(VFR), 공역, 자격·등록·감항', '필기시험'],
          ['2', '공중항법 (Air Navigation)', '45시간', '지문항법, 추측항법, 비행계기, 항법계산, 중량·평형', '필기/실습'],
          ['3', '공중기상 (Aviation Meteorology)', '30시간', '대기구조, 기단·전선, 뇌우·착빙·난류, METAR/TAF 해석', '필기시험'],
          ['4', '비행이론 (Principles of Flight & Systems)', '45시간', '공기역학, C172 기체·엔진·전기·연료계통, 성능/한계', '필기시험'],
          ['5', '항공교통·통신정보업무 (ATC & Comm)', '40시간', '관제절차, 무선통신 용어, 비상통신, NOTAM/AIP', '필기/구술'],
          ['6', '학과 종합시험 (Exams)', '5시간', '과정 중간 및 수료 종합 학과평가', '종합평가'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc1-cert-courses', label: '지정서 자가용 조종사과정', direction: 'upstream' },
      { targetSectionId: 'doc2-b001', label: '훈련운영기준 B001.b', direction: 'upstream' },
      { targetSectionId: 'doc3-ch10-50-jeju', label: '교육규정 제50조 제주 교과과정', direction: 'upstream' },
      { targetSectionId: 'doc3-forms', label: '별지 3 운항학과 연계표', direction: 'upstream' },
      { targetSectionId: 'doc4-app1-2', label: '부록 1-2 자가용과정 실기교육', direction: 'lateral' },
    ],
    keywords: ['부록 1', '부록 1-1', '자가용', 'PPL', '학과 180h', '항공법규', '공중항법', '공중기상'],
  },
  {
    id: 'doc4-app1-2',
    docId: 'doc4',
    chapter: '부록 1. 자가용 조종사과정 (PPL)',
    code: '부록 1-2',
    title: '자가용과정 비행실기 운용계획 총괄표 및 Lesson 1~33',
    pdfPage: 24,
    summary:
      '총 67시간 편성 실라버스(Lesson 1~33, Stage 1~3 Oral Check 및 Abnormal SIM 포함)로 기본조종, 장주·단독비행, 야외비행 및 최종평가를 수행합니다.',
    content: [
      '자가용 실기과정은 Stage 1(기초 비행조작 및 장주·Initial Solo), Stage 2(고급 기동, 비정상절차 SIM, Local Solo 및 야외항법), Stage 3(장거리 단독 야외비행, 야간비행 및 최종실기시험 대비)로 구성된다.',
      '각 Stage 종료 전 반드시 구술평가(Stage 1~3 Oral CHK) 및 단계평가를 통과하여야 다음 단계 또는 단독비행(제46조)에 진급할 수 있다.',
    ],
    tables: [
      {
        caption: '부록 1-2 자가용 실기 단계별 Lesson 구성 (총 67h 실라버스 체계)',
        headers: ['단계 (Stage)', 'Lesson 범위', '핵심 훈련 기동 및 평가 (PTS 기준)', '비고'],
        rows: [
          ['Stage 1', 'Lesson 1 ~ 13 + Oral CHK 1', 'Pre-flight, Taxi, Straight & Level, Turns, Climbs/Descents, Slow Flight, Stalls, Traffic Pattern, Takeoffs & Landings, Initial Solo (L13)', '제46조 Initial Solo 승인'],
          ['Stage 2', 'Lesson 14 ~ 24 + Abnormal SIM + Oral CHK 2', 'Steep Turns, Ground Reference Maneuvers, Short/Soft-field T/O & LDG, Emergency Operations, Abnormal Procedures (SIM/FTD), Dual/Solo Cross-Country 도입', 'FTD 비정상절차 연계'],
          ['Stage 3', 'Lesson 25 ~ 33 + Oral CHK 3', 'Solo Cross-Country (장거리 야외비행), Diversion & Lost Procedures, Basic Instrument (Hood), Night Flight, Final Stage Check & Practical Test Prep', '수료 최종평가(제29조)'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-b001', label: '훈련운영기준 B001.b (법정 35h 이상)', direction: 'upstream' },
      { targetSectionId: 'doc2-a016', label: '훈련운영기준 A016 FTD/SIM 인정', direction: 'upstream' },
      { targetSectionId: 'doc3-ch9-46', label: '교육규정 제46조 단독비행(Solo) 절차', direction: 'upstream' },
      { targetSectionId: 'doc4-app2-1', label: '다음 과정: 부록 2 계기비행증명과정', direction: 'lateral' },
    ],
    keywords: ['부록 1-2', '자가용 실기', '67시간', 'Lesson 1~33', 'Oral CHK', 'Abnormal SIM', 'Solo'],
  },
  {
    id: 'doc4-app2-1',
    docId: 'doc4',
    chapter: '부록 2. 계기비행증명과정 (IR)',
    code: '부록 2-1',
    title: '계기과정 학과교육 과목 운영계획서 (70h)',
    pdfPage: 68,
    summary:
      '계기비행증명과정 학과 70시간(항공법규 8, 운항일반 15, 계기비행 및 비상절차 30, 항공교통관제시스템 15, 시험 2)의 과목별 강의계획서입니다.',
    content: [
      '부록 2-1은 계기비행기상(IMC) 환경에서 안전한 계기비행(IFR)을 수행하기 위한 IFR 법규, 항법시설(VOR/DME/ILS/RNAV), 계기접근차트(IAP) 판독 및 관제절차 이론 70시간을 규정한다.',
    ],
    tables: [
      {
        caption: '부록 2-1 계기과정 학과과목 배정표 (70h)',
        headers: ['순번', '교과목명', '시간', '핵심 교육내용'],
        rows: [
          ['1', '항공법규 (IFR Regulations)', '8시간', 'IFR 비행규칙, 연료요건, 교체공항, 최저치(Minimums)'],
          ['2', '운항일반 (Flight Operations & Weather)', '15시간', 'IFR 비행계획, 고고도/착빙 기상, 공간정위상실 등 인적요인'],
          ['3', '계기비행 및 비상절차 (Instrument & Emergency)', '30시간', 'Basic Attitude Instrument, Holding, VOR/ILS/RNP 접근, 두절·계기고장'],
          ['4', '항공교통관제시스템 (ATC System)', '15시간', 'IFR Clearance, 레이더 벡터, SID/STAR, 관제협조'],
          ['5', '학과 시험 (Exams)', '2시간', '과정 학과 종합평가'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-b001', label: '훈련운영기준 B001.c (70h/40h)', direction: 'upstream' },
      { targetSectionId: 'doc3-ch10-50-jeju', label: '교육규정 제50조 제주 계기과정', direction: 'upstream' },
      { targetSectionId: 'doc4-app2-2', label: '부록 2-2 계기과정 실기교육', direction: 'lateral' },
    ],
    keywords: ['부록 2', '부록 2-1', '계기과정', 'IR', 'IFR', '70시간', '계기접근'],
  },
  {
    id: 'doc4-app2-2',
    docId: 'doc4',
    chapter: '부록 2. 계기비행증명과정 (IR)',
    code: '부록 2-2',
    title: '계기과정 비행실기 운용계획 총괄표 (Stage 1 L1~9 · Stage 2 L1~10)',
    pdfPage: 75,
    summary:
      '실기 55h/40h+계기 10.5h 체계로 Stage 1(Lesson 1~9 + Oral CHK 1: 기본계기/체공/비정밀접근)과 Stage 2(Lesson 1~10 + Oral CHK 2: 정밀접근/계기야외/Partial Panel)를 수행합니다.',
    content: [
      'Stage 1 (Lesson 1~9 + Oral Check 1): FTD 및 항공기를 병행하여 Basic Attitude Instrument Flying, Partial Panel 기초, Intercepting & Tracking, Holding Pattern 및 VOR/RNAV 비정밀접근을 숙달한다.',
      'Stage 2 (Lesson 1~10 + Oral Check 2): ILS 정밀접근, Missed Approach, Circling Approach, IFR Cross-Country, Lost Communication 절차 및 최종 계기실기평가를 수행한다.',
    ],
    tables: [
      {
        caption: '부록 2-2 계기과정 실기 Stage 구성',
        headers: ['단계', 'Lesson 범위', '핵심 훈련 항목', '평가'],
        rows: [
          ['Stage 1', 'Lesson 1 ~ 9', 'Attitude Instrument, Steep Turns/Stalls by Instruments, DME Arc, Holding, Non-Precision Approach (FTD/AC)', 'Stage 1 Oral CHK & Flight CHK'],
          ['Stage 2', 'Lesson 1 ~ 10', 'ILS Precision Approach, RNAV(GNSS), Partial Panel Approach, IFR Cross-Country, Emergency/Lost Comm', 'Stage 2 Oral CHK & Final CHK'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-a016', label: '훈련운영기준 A016 FTD 활용 기준', direction: 'upstream' },
      { targetSectionId: 'doc3-ch9-48', label: '교육규정 제48조 Simulator 운영', direction: 'upstream' },
      { targetSectionId: 'doc4-app3-1', label: '다음 과정: 부록 3 사업용 조종사과정', direction: 'lateral' },
    ],
    keywords: ['부록 2-2', '계기 실기', 'Stage 1', 'Stage 2', 'ILS', 'Holding', 'Partial Panel'],
  },
  {
    id: 'doc4-app3-1',
    docId: 'doc4',
    chapter: '부록 3. 사업용 조종사과정 (CPL)',
    code: '부록 3-1',
    title: '사업용과정 학과교육 과목 운영계획서 (300h / 누적 515h)',
    pdfPage: 104,
    summary:
      '사업용 조종사과정 학과(국제·국내항공법규 30, 조종관련 30, 공중항법 60, 항공기상 60, 비행이론 60, 항공교통통신정보업무 45, 시험 15)의 세부 운영계획서입니다.',
    content: [
      '부록 3-1은 사업용 조종사로서 여객·화물 등 영리운항 수준의 전문 이론 지식을 배양하기 위한 7개 교과영역(CPL 단독 300h, PPL 연계 누적 515h / 법정 510h[330h])을 규정한다.',
    ],
    tables: [
      {
        caption: '부록 3-1 사업용과정 학과과목 배정표 (CPL 파트 300h)',
        headers: ['순번', '교과목명', '시간', '핵심 교육내용'],
        rows: [
          ['1', '국제·국내 항공법규', '30시간', 'ICAO 부속서, 항공안전법 사업용·운송사업 규정'],
          ['2', '조종관련 (Human Factors & Performance)', '30시간', 'CRM/TEM, 항공생리, 상업운항 의사결정(ADM)'],
          ['3', '공중항법 (Advanced Navigation)', '60시간', '고속/장거리 항법계획, 무선·위성항법, W&B'],
          ['4', '항공기상 (Advanced Meteorology)', '60시간', '제트기류, 전선·저기압 심화, 악기상 회피 및 일기도 분석'],
          ['5', '비행이론 (Aerodynamics & Systems)', '60시간', '고성능 기체·가변피치/복잡항공기 계통, 성능차트 해석'],
          ['6', '항공교통·통신정보업무', '45시간', '국제항공통신, 공역통제, 항공정보간행물(AIP)'],
          ['7', '학과 시험', '15시간', '단계 및 수료 종합평가'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc1-cert-courses', label: '지정서 사업용 조종사과정', direction: 'upstream' },
      { targetSectionId: 'doc2-b001', label: '훈련운영기준 B001.d (510/150h)', direction: 'upstream' },
      { targetSectionId: 'doc3-ch10-50-uljin', label: '교육규정 제50조 울진 사업용과정', direction: 'upstream' },
      { targetSectionId: 'doc4-app3-2', label: '부록 3-2 사업용과정 실기교육', direction: 'lateral' },
    ],
    keywords: ['부록 3', '부록 3-1', '사업용', 'CPL', '300시간', '510시간', 'CRM', 'TEM'],
  },
  {
    id: 'doc4-app3-2',
    docId: 'doc4',
    chapter: '부록 3. 사업용 조종사과정 (CPL)',
    code: '부록 3-2',
    title: '사업용과정 비행실기 운용계획 총괄표 (총 218h · Lesson 1~45)',
    pdfPage: 123,
    summary:
      '총 218시간 편성 체계로 Stage 1(Lesson 1~23 + Abnormal Dual-FTD + Oral CHK 1)과 Stage 2(Lesson 24~45 + Oral CHK 2)의 상업적 비행정밀도·장거리 야외·야간·복잡비행을 훈련합니다.',
    content: [
      'Stage 1 (Lesson 1~23 + Abnormal Dual-FTD + Oral CHK 1): 상업용 수준의 정밀 조종기동(Steep Spirals, Chandelles, Lazy Eights, Eights-on-Pylons, Power-off 180° Accuracy Approach & Landing) 및 FTD 비정상절차를 훈련한다.',
      'Stage 2 (Lesson 24~45 + Oral CHK 2): 장거리 Solo/Dual 야외비행(제36조 540km·2개 이상 공항 착륙 포함), 야간 장주·야외비행, 복합계기 보완 및 최종 사업용 실기평가 대비를 완료한다.',
    ],
    tables: [
      {
        caption: '부록 3-2 사업용 실기 Stage 구성 (총 218h 체계)',
        headers: ['단계', 'Lesson 범위', '핵심 기동 (CPL PTS)', '연계 평가'],
        rows: [
          ['Stage 1', 'Lesson 1 ~ 23 + Abnormal Dual-FTD', 'Chandelles, Lazy Eights, Steep Spiral, Eights-on-Pylons, Power-off 180° Precision Landing, Abnormal FTD', 'Stage 1 Oral CHK & Flight CHK'],
          ['Stage 2', 'Lesson 24 ~ 45', '장거리 Cross-Country (540km/2공항 이상), Night Dual/Solo, High-precision Airwork & Final Check Prep', 'Stage 2 Oral CHK & Final CHK'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-b001', label: '훈련운영기준 B001.d (법정 150h)', direction: 'upstream' },
      { targetSectionId: 'doc3-ch9-36', label: '교육규정 제36조 야외비행 540km 기준', direction: 'upstream' },
      { targetSectionId: 'doc4-app4-1', label: '다음 과정: 부록 4 다발등급한정', direction: 'lateral' },
    ],
    keywords: ['부록 3-2', '사업용 실기', '218시간', 'Lesson 1~45', 'Chandelles', 'Lazy Eights', 'Power-off 180'],
  },
  {
    id: 'doc4-app4-1',
    docId: 'doc4',
    chapter: '부록 4. 조종사 등급한정 추가과정 (DA-42NG MEL)',
    code: '부록 4-1 · 4-2',
    title: '다발등급한정 추가과정 학과(32h) 및 실기(10h+FTD 3h, Lesson 1~7)',
    pdfPage: 179,
    summary:
      '육상다발(DA-42NG, HL2035) 등급한정 추가과정의 학과 32시간(항공기일반 12, 조종법 18, 시험 2)과 실기 10시간+FTD 3.0시간(Lesson 1~7 + Oral CHK)을 규정합니다.',
    content: [
      '부록 4-1 (학과 32h): DA-42NG 쌍발 디젤(Austro Engine E4), FADEC, 가변피치 프로펠러, 제빙·유압·연료계통 등 항공기 일반(12h), 단발기 부작동(OEI) 공기역학·Vmc·다발 성능·비상조종법(18h) 및 시험(2h)으로 구성된다.',
      '부록 4-2 (실기 10h + FTD 3.0h): BRAA 2013-002 DA-42NG FTD 3시간으로 단발엔진 고장(Engine Failure after T/O, OEI Approach/Go-around) 및 Vmc 시범 절차를 숙달한 후, 실항공기 HL2035에서 Lesson 1~7 및 구술·최종실기평가를 완료한다.',
    ],
    tables: [
      {
        caption: '부록 4 다발등급한정 추가과정 요약 (DA-42NG)',
        headers: ['구분', '편성 시간', '핵심 훈련 내용'],
        rows: [
          ['부록 4-1 학과 (32h)', '항공기일반 12h + 조종법 18h + 시험 2h', 'DA-42NG FADEC 계통, Vmc 요인, OEI 성능 및 중량·평형'],
          ['부록 4-2 FTD (3.0h)', 'BRAA 2013-002 DA-42NG FTD 5등급', '엔진고장 식별·확인·페더링 절차, OEI 계기접근'],
          ['부록 4-2 실기 (10.0h)', 'Lesson 1 ~ 7 + Oral CHK', '정상/측풍 이착륙, Steep Turns, Slow Flight/Stalls, Vmc Demo, OEI Approach & Landing, Final Check'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc1-cert-courses', label: '지정서 등급한정 추가과정', direction: 'upstream' },
      { targetSectionId: 'doc2-a003', label: '훈련운영기준 A003 DA-42NG (HL2035)', direction: 'upstream' },
      { targetSectionId: 'doc2-a016', label: '훈련운영기준 A016 DA-42NG FTD (BRAA 2013-002)', direction: 'upstream' },
      { targetSectionId: 'doc2-b001', label: '훈련운영기준 B001.e (법정 20h/10h)', direction: 'upstream' },
      { targetSectionId: 'doc3-ch10-50-uljin', label: '교육규정 제50조 울진 등급한정과정', direction: 'upstream' },
    ],
    keywords: ['부록 4', 'DA-42NG', 'HL2035', 'MEL', '다발등급한정', 'Vmc', 'OEI', 'Lesson 1~7'],
  },
  {
    id: 'doc4-app5-1',
    docId: 'doc4',
    chapter: '부록 5. 조종교육증명과정 (CFI)',
    code: '부록 5-1 · 5-2',
    title: '조종교육증명과정 학과(141h) 및 실기(20.5h+FTD 8.0h, Lesson 1~18)',
    pdfPage: 199,
    summary:
      '조종교육증명(CFI) 학과 141시간(항공법규 10, 사업용복습 40, 교육심리학 50, 교육방법 24, 비행안전 5, 인적수행 5, 시험 7)과 Stage 1~3 실기(Lesson 1~18 + Oral CHK 1~3)를 규정합니다.',
    content: [
      '부록 5-1 (학과 141h): 교관으로서 필요한 교육심리학(FOI 50h) 및 교수방법론(24h), 사업용 비행지식 심화 복습(40h), 교관 관련 항공법규(10h), 비행안전이론(5h), 인적수행능력(5h) 및 평가(7h)로 편성된다.',
      '부록 5-2 (실기 총 20.5h + FTD 8.0h): 우측 조종석(Right Seat)에서 비행기를 조종하며 동시에 구술 설명(Demonstrate & Explain)하는 능력을 Stage 1~3(Lesson 1~18 + Oral CHK 1~3)에 걸쳐 검증한다. 수료 시 총비행경력 230시간 이상 요건(B001.f)을 확인한다.',
    ],
    tables: [
      {
        caption: '부록 5 조종교육증명과정 학과(141h) 및 실기(Stage 1~3) 구성',
        headers: ['구분', '시간 / 범위', '주요 훈련 및 평가 내용'],
        rows: [
          ['부록 5-1 학과', '총 141시간 (7개 영역)', '항공법규 10, 사업용복습 40, 교육심리학 50, 교육방법 24, 비행안전 5, 인적수행 5, 시험 7'],
          ['부록 5-2 Stage 1', 'FTD 8.0h + 실기 초기', '우측석 기본조종 적응, FTD 계기교수법, 기본기동 시범 및 설명, Oral CHK 1'],
          ['부록 5-2 Stage 2', '실기 중기 (Lesson 1~18 내)', 'PPL/CPL 기동 시범, 실속·비상절차 교정 지도, 학생 오류 교정(Error Correction), Oral CHK 2'],
          ['부록 5-2 Stage 3', '실기 최종 단계', '종합 모의 강의 및 비행지도 시연, 최종실기평가 대비, Oral CHK 3'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc1-cert-courses', label: '지정서 조종교육증명과정', direction: 'upstream' },
      { targetSectionId: 'doc2-b001', label: '훈련운영기준 B001.f (230h 경력요건)', direction: 'upstream' },
      { targetSectionId: 'doc3-ch10-50-jeju', label: '교육규정 제50조 제주 CFI (141/25h)', direction: 'upstream' },
      { targetSectionId: 'doc4-app6-1', label: '다음 과정: 부록 6 비행교관 임용과정', direction: 'lateral' },
    ],
    keywords: ['부록 5', '조종교육증명', 'CFI', '141시간', '교육심리학', '우측석', 'Lesson 1~18'],
  },
  {
    id: 'doc4-app6-1',
    docId: 'doc4',
    chapter: '부록 6. 비행교관 임용과정',
    code: '부록 6-1 · 6-2',
    title: '신입 비행교관 임용과정 학과(단발 22h·다발 24h) 및 실기(단발·다발 Lesson)',
    pdfPage: 243,
    summary:
      '교육규정 제10조에 따른 신입 비행교관 표준화 임용교육으로서, 단발(학과 22h / IFR 8h+2h·VFR 12h) 및 다발(학과 24h / 실기 27h+FTD 3h) 세부 실라버스와 임용평가를 규정합니다.',
    content: [
      '부록 6-1 (학과교육): 단발 교관 임용자 22시간, 다발 교관 임용자 24시간 동안 한국항공대학교 비행교육원 교육규정·SOP·안전관리시스템(SMS)·기종별 비정상절차·표준화 평가기준 및 학생 지도 기법을 이수한다.',
      '부록 6-2 (실기교육): ① 단발 교관 임용과정은 IFR 실기(Lesson 1~5, 8h+2h)와 VFR 실기(Lesson 1~5 + Evaluation, 12h)로 구성되어 교육규정 제10조의 총 32h 임용실기 체계를 이룬다.',
      '② 다발 교관 임용과정(DA-42NG)은 FTD 3h 및 실기 Lesson 1~13 + Evaluation(27h 포함 제10조 총 69.5h 체계)으로 우측석 OEI 지도, 기종별 긴급처치 시범 및 최종 임용평가를 통과하여야 정규 교관으로 보직된다.',
    ],
    tables: [
      {
        caption: '부록 6 신입 비행교관 임용과정 단발·다발 비교표',
        headers: ['과정 구분', '학과 시간 (6-1)', '실기 구성 (6-2)', '연계 규정'],
        rows: [
          ['단발 비행교관 임용 (C172R/S)', '22시간', 'IFR Lesson 1~5 (8h+2h) · VFR Lesson 1~5 + Evaluation (12h) 등 (제10조 총 32h)', '교육규정 제9조·제10조'],
          ['다발 비행교관 임용 (DA-42NG)', '24시간', 'DA-42NG 실기 27h + FTD 3h, Lesson 1~13 + Evaluation 등 (제10조 총 69.5h)', '교육규정 제10조·A013'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-a013', label: '훈련운영기준 A013 교관 자격 및 연 1회 평가', direction: 'upstream' },
      { targetSectionId: 'doc3-ch2-9', label: '교육규정 제9조 비행교관 구분 및 자격', direction: 'upstream' },
      { targetSectionId: 'doc3-ch2-10', label: '교육규정 제10조 신입 비행교관 임용교육', direction: 'upstream' },
    ],
    keywords: ['부록 6', '비행교관 임용', '단발 22h', '다발 24h', 'IFR Lesson 1~5', 'VFR Lesson 1~5', 'Evaluation'],
  },
];
