import { EbookSection } from '../types/ebook';

export const DOC4_PART1: EbookSection[] = [
  {
    id: 'doc4-toc',
    docId: 'doc4',
    chapter: '부록 전체 목차 및 개요',
    code: '부록 총괄 (Ver.1)',
    title: '교육규정 부록 전체 목차 (부록 1~6 · 291p)',
    pdfPage: 2,
    summary:
      '교육규정 제52조의1에 따라 2026.10.27. 신설·편성된 부록 1(자가용)~부록 6(비행교관 임용)의 전체 페이지 구성 및 문서 1·2·3 연계 총괄표입니다.',
    content: [
      '문서명: (비교원 2-1-7) 한국항공대 전문교육기관 교육규정 부록 (Ver.1 · 2026.10.27. 시행)',
      '본 부록은 교육규정 제52조의1(부록 및 세부지침의 제·개정)에 따라 각 과정의 학과 교육과목 운영계획서(X-1)와 비행실기 운용계획 총괄표 및 Lesson별 실기표준(X-2)을 수록한 실행 교범이다.',
    ],
    tables: [
      {
        caption: '교육규정 부록(문서 4) 전체 목차 및 편성 시간',
        headers: ['부록 번호', '과정명', '학과 편성 (X-1)', '실기 편성 (X-2)', '원문 페이지'],
        rows: [
          ['부록 1', '자가용 조종사과정 (PPL)', '1-1 학과 180h (울진 215h)', '1-2 실기 67h (Lesson 1~33 + Oral 1~3 + Abnormal SIM)', 'p.4 ~ p.66'],
          ['부록 2', '계기비행증명과정 (IR)', '2-1 학과 70h (울진 138h)', '2-2 실기 55h/40h+10.5h (Stage 1 L1~9 · Stage 2 L1~10)', 'p.68 ~ p.102'],
          ['부록 3', '사업용 조종사과정 (CPL)', '3-1 학과 300h (누적 515h)', '3-2 실기 총 218h (Stage 1 L1~23 · Stage 2 L24~45)', 'p.104 ~ p.177'],
          ['부록 4', '등급한정 추가과정 (DA-42NG)', '4-1 학과 32h', '4-2 실기 10h+FTD 3.0h (Lesson 1~7 + Oral CHK)', 'p.179 ~ p.197'],
          ['부록 5', '조종교육증명과정 (CFI)', '5-1 학과 141h', '5-2 실기 20.5h+FTD 8.0h (Stage 1~3 L1~18 + Oral 1~3)', 'p.199 ~ p.241'],
          ['부록 6', '비행교관 임용과정', '6-1 단발 22h · 다발 24h', '6-2 단발 IFR 8h+2h/VFR 12h · 다발 27h+FTD 3h', 'p.243 ~ p.291'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc3-ch10-52-1', label: '교육규정 제52조의1 부록 제·개정 근거', direction: 'upstream' },
      { targetSectionId: 'doc4-app1-1', label: '부록 1-1 자가용 학과', direction: 'lateral' },
      { targetSectionId: 'doc4-app2-1', label: '부록 2-1 계기 학과', direction: 'lateral' },
      { targetSectionId: 'doc4-app3-1', label: '부록 3-1 사업용 학과', direction: 'lateral' },
      { targetSectionId: 'doc4-app4-1', label: '부록 4-1 등급한정 학과', direction: 'lateral' },
      { targetSectionId: 'doc4-app5-1', label: '부록 5-1 조종교육증명 학과', direction: 'lateral' },
      { targetSectionId: 'doc4-app6-1', label: '부록 6-1 비행교관 임용 학과', direction: 'lateral' },
    ],
    keywords: ['부록 목차', 'Ver.1', '제52조의1', '291p'],
  },
  {
    id: 'doc4-app1-1',
    docId: 'doc4',
    chapter: '부록 1. 자가용 조종사과정 (PPL)',
    code: '부록 1-1',
    title: '자가용과정 학과교육 과목 운영계획서 (180h / 울진 215h)',
    pdfPage: 4,
    summary:
      '자가용 조종사과정 법정 학과 180시간(항공법규 15, 공중항법 45, 공중기상 30, 비행이론 45, 항공교통통신정보업무 40, 시험 5)의 과목별 교육목표·세부단원·평가방법을 수록합니다.',
    content: [
      '1. 교육목표: 자가용 조종사(비행기) 자격 취득에 필요한 항공법규, 공중항법, 공중기상, 비행원리·항공기시스템, 항공교통·통신정보업무 이론을 체계적으로 습득한다.',
      '2. 운영방식: 제주비행훈련원은 별지 3(운항학과 722h 연계표)을 적용하여 이수하며, 울진비행훈련원은 편성 학과 215시간 계획서에 따라 전 과목을 직접 강의·평가한다. 결석 시 제15조(15% 이하 Self-Study) 기준을 적용한다.',
    ],
    tables: [
      {
        caption: '부록 1-1 자가용과정 학과 과목별 세부 운영계획표 (법정 180h)',
        headers: ['과목코드 / 과목명', '배정시간', '세부 단원 및 강의 내용', '교재 · 평가'],
        rows: [
          ['1. 항공법규', '15시간', '항공안전법 총칙, 항공기 등록·감항증명, 조종사 자격·업무범위, 시계비행규칙(VFR), 공역분류, 항공사고 보고', '항공안전법령집 · 필기'],
          ['2. 공중항법', '45시간', '지구좌표·자차·편차, 항공도(Sectional) 판독, 지문·추측항법, 풍삼각형(E6B), 비행계기·자기나침반 오차, VOR/GPS 기초, 중량·평형(W&B)', 'PHAK · 필기/계산'],
          ['3. 공중기상', '30시간', '대기조성·기압·온도·밀도고도, 바람·코리올리·대기안정도, 구름·강수, 기단·전선, 뇌우·착빙·윈드시어, METAR·TAF·일기도 해독', '항공기상학 · 필기'],
          ['4. 비행이론', '45시간', '날개골·양력·항력·실속·스핀, 안정성과 조종성, 하중배수, C172 기체구조·Lycoming 엔진·연료·전기·유압계통, 이착륙·상승 성능차트', 'POH / PHAK · 필기'],
          ['5. 항공교통·통신정보업무', '40시간', '항공교통관제(ATC) 체계, 비행장·접근·지역관제, 무선통신 표준용어, 트랜스폰더·비상코드(7500/7600/7700), AIP·NOTAM', 'AIM · 필기/구술'],
          ['6. 학과평가 시험', '5시간', '과목별 단원평가 및 수료 종합평가 (출석 85% 이상 응시)', '종합 필기평가'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc1-cert-courses', label: '지정서 자가용 조종사과정', direction: 'upstream' },
      { targetSectionId: 'doc2-b001', label: '훈련운영기준 B001.b', direction: 'upstream' },
      { targetSectionId: 'doc3-form3', label: '교육규정 별지 3 운항학과 연계표', direction: 'upstream' },
      { targetSectionId: 'doc4-app1-2', label: '부록 1-2 자가용 실기 Stage 1', direction: 'lateral' },
    ],
    keywords: ['부록 1-1', '자가용 학과', '항공법규 15', '공중항법 45', '공중기상 30', '비행이론 45', '항공교통통신 40'],
  },
  {
    id: 'doc4-app1-2',
    docId: 'doc4',
    chapter: '부록 1. 자가용 조종사과정 (PPL)',
    code: '부록 1-2 (Stage 1)',
    title: '자가용 실기 운용계획 총괄표 및 Stage 1 (Lesson 1~13 · Initial Solo)',
    pdfPage: 24,
    summary:
      '총 67시간 편성 실라버스의 총괄 배정표와 Stage 1(Lesson 1~13 + Oral CHK 1: 지상절차·기초조종·장주이착륙·Initial Solo) 세부 훈련표를 수록합니다.',
    content: [
      '부록 1-2 자가용 비행실기 운용계획 총괄표는 법정 최소 35시간을 상회하는 총 67시간 체계(Dual, Solo, Cross-Country, Night, Basic Instrument 및 FTD 비정상절차 포함)로 편성되어 단계별 완성도를 보장한다.',
      'Stage 1에서는 항공기 외부점검(제43조), 기초 4대 기동(직진수평·선회·상승·강하), 저속비행·실속회복, 장주 및 정상/측풍 이착륙을 습득한 후 Oral Check 1 및 주임교관 단계평가를 통과하여 Lesson 13 Initial Solo(제46조)를 수행한다.',
    ],
    tables: [
      {
        caption: '부록 1-2 자가용 실기 Stage 1 Lesson 1~13 세부 구성',
        headers: ['Lesson', '훈련 구분', '주요 훈련 항목 (Syllabus Tasks)', '단계 확인'],
        rows: [
          ['Lesson 1 ~ 3', 'Dual (기초)', 'Preflight Inspection, Engine Start, Taxi, Straight & Level, Climbs/Descents, Medium Turns, Airport Area Orientation', '일일평가'],
          ['Lesson 4 ~ 6', 'Dual (기동)', 'Slow Flight (MCA), Power-off/Power-on Stalls, Steep Turns, Ground Reference Maneuvers (Turns Around a Point, S-Turns)', '일일평가'],
          ['Lesson 7 ~ 10', 'Dual (장주)', 'Traffic Pattern Operations, Normal/Crosswind Takeoffs & Landings, Go-Around, Wake Turbulence Avoidance', '일일평가'],
          ['Lesson 11 ~ 12', 'Dual + Oral CHK 1', 'Simulated Engine Failure in Pattern, Pre-Solo Review, Stage 1 Oral Check (POH/공역/비상절차) & Stage 1 Flight Check', '단계평가 1'],
          ['Lesson 13', 'Initial Solo', '최초 단독비행(Initial Solo) — 교관 동승 점검 후 3회 장주 이착륙 (제46조 승인 필수)', '단독비행 1'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-b001', label: '훈련운영기준 B001.b (35h 이상)', direction: 'upstream' },
      { targetSectionId: 'doc3-ch9-46', label: '교육규정 제46조 단독비행 절차', direction: 'upstream' },
      { targetSectionId: 'doc4-app1-2b', label: '부록 1-2 Stage 2 · Stage 3 (Lesson 14~33)', direction: 'lateral' },
    ],
    keywords: ['부록 1-2', '67시간', 'Stage 1', 'Lesson 1~13', 'Initial Solo', 'Oral CHK 1'],
  },
  {
    id: 'doc4-app1-2b',
    docId: 'doc4',
    chapter: '부록 1. 자가용 조종사과정 (PPL)',
    code: '부록 1-2 (Stage 2·3)',
    title: '자가용 실기 Stage 2 (Lesson 14~24 · Abnormal SIM) 및 Stage 3 (Lesson 25~33)',
    pdfPage: 44,
    summary:
      '단거리·비포장 이착륙, Abnormal SIM 비정상절차, Local Solo, 단독 야외비행(XC Solo), 기본계기(Hood), 야간비행 및 최종평가 대비(Lesson 14~33)를 수록합니다.',
    content: [
      'Stage 2 (Lesson 14~24 + Abnormal SIM + Oral CHK 2): 단거리/비포장 이착륙(Short/Soft-field), 급선회, 공역 단독비행(Local Solo), FTD/SIM을 활용한 비정상·비상절차(Abnormal SIM) 및 교관동승 야외비행을 이수한다.',
      'Stage 3 (Lesson 25~33 + Oral CHK 3): 단독 야외비행(Solo Cross-Country), 경로변경(Diversion) 및 위치상실(Lost) 처치, 후드 기본계기비행, 야간 장주·항로비행 및 최종실기시험 대비(Oral CHK 3 + Final Check)를 완료한다.',
    ],
    tables: [
      {
        caption: '부록 1-2 Stage 2 · Stage 3 (Lesson 14~33) 세부 구성',
        headers: ['Stage / Lesson', '구분', '핵심 실기 항목 (PTS 기준)'],
        rows: [
          ['Stage 2 · L14 ~ 18', 'Dual / Local Solo', 'Short-field & Soft-field Takeoffs/Landings, Forward Slip, 공역 기동 숙달 및 Local Solo'],
          ['Stage 2 · Abnormal SIM', 'FTD / SIM', 'Engine Fire, Alternator/Electrical Failure, Vacuum/Pitot-Static Failure, Emergency Descent (A016 FTD)'],
          ['Stage 2 · L19 ~ 24', 'Dual XC / Oral CHK 2', 'Pilotage & Dead Reckoning, VOR/GPS Tracking, Diversion, Dual Cross-Country & Stage 2 Oral/Flight Check'],
          ['Stage 3 · L25 ~ 29', 'XC Solo / Instrument', 'Cross-Country Solo (다수 공항 기착), Basic Attitude Instrument by Hood, Unusual Attitude Recovery'],
          ['Stage 3 · L30 ~ 33', 'Night / Final Check', 'Night Preflight/Traffic Pattern/Landings, 전체 기동 종합 복습, Stage 3 Oral CHK 3 & 수료 최종실기평가'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc4-app1-2', label: '부록 1-2 Stage 1 (Lesson 1~13)', direction: 'lateral' },
      { targetSectionId: 'doc2-a016', label: '훈련운영기준 A016 FTD 인정', direction: 'upstream' },
      { targetSectionId: 'doc4-app2-1', label: '다음 과정: 부록 2 계기과정', direction: 'lateral' },
    ],
    keywords: ['Stage 2', 'Stage 3', 'Lesson 14~33', 'Abnormal SIM', 'Cross-Country Solo', 'Night'],
  },
  {
    id: 'doc4-app2-1',
    docId: 'doc4',
    chapter: '부록 2. 계기비행증명과정 (IR)',
    code: '부록 2-1',
    title: '계기과정 학과교육 과목 운영계획서 (70h / 울진 138h)',
    pdfPage: 68,
    summary:
      '계기비행증명과정 학과 70시간(항공법규 8, 운항일반 15, 계기비행 및 비상절차 30, 항공교통관제시스템 15, 시험 2)의 과목별 세부 운영계획을 수록합니다.',
    content: [
      '계기과정 학과교육은 계기비행기상(IMC)에서의 안전한 계기운항, 항행안전시설(VOR·DME·ILS·RNAV/GNSS) 원리, 계기접근차트(IAP) 판독, 체공·절차선회 및 관제절차 숙달을 목표로 한다.',
    ],
    tables: [
      {
        caption: '부록 2-1 계기과정 학과 과목별 배정표 (70h 기준)',
        headers: ['과목명', '시간', '세부 교육 내용'],
        rows: [
          ['1. 항공법규 (IFR)', '8시간', 'IFR 기상최저치, 교체공항 지정요건, IFR 연료요건, 계기비행 장비요건, 최저강하고도(MDA/DA)'],
          ['2. 운항일반 (IFR Weather & Human Factors)', '15시간', 'IFR 비행계획서(Flight Plan), 고고도 착빙·뇌우·난류, 공간정위상실(Spatial Disorientation), 계기 스캔·인적요인'],
          ['3. 계기비행 및 비상절차', '30시간', 'Attitude Instrument Flying, Partial Panel, Holding Entry(Direct/Teardrop/Parallel), SID/STAR/IAP, ILS·VOR·RNP 접근, 두절(Lost Comm)'],
          ['4. 항공교통관제시스템 (ATC)', '15시간', 'IFR Clearance(CRAFT), 레이더 벡터·분리, Enroute/Terminal ATC 협조, 접근관제 절차'],
          ['5. 학과 평가 시험', '2시간', '과정 종합 필기시험'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-b001', label: '훈련운영기준 B001.c (70h/40h)', direction: 'upstream' },
      { targetSectionId: 'doc3-ch10-50-jeju', label: '교육규정 제50조 제주 계기과정', direction: 'upstream' },
      { targetSectionId: 'doc4-app2-2', label: '부록 2-2 계기 실기 운용계획', direction: 'lateral' },
    ],
    keywords: ['부록 2-1', '계기 학과', '70시간', 'Holding', 'IAP', 'Lost Comm'],
  },
  {
    id: 'doc4-app2-2',
    docId: 'doc4',
    chapter: '부록 2. 계기비행증명과정 (IR)',
    code: '부록 2-2',
    title: '계기과정 비행실기 운용계획 총괄표 (Stage 1 L1~9 · Stage 2 L1~10)',
    pdfPage: 75,
    summary:
      '실기 55h/40h+계기 10.5h 체계로 FTD와 실항공기를 병행하여 기본계기·체공·비정밀접근(Stage 1 L1~9)과 정밀접근·Partial Panel·IFR 야외비행(Stage 2 L1~10)을 수행합니다.',
    content: [
      'Stage 1 (Lesson 1~9 + Oral CHK 1): FTD(A016 인가)와 항공기를 연계하여 기본 자세계기비행(Instrument Scan & Cross-check), 계기상승·강하·선회, 표준선회율(Standard Rate Turn), VOR/RNAV 방사선 포착·추적, DME Arc, 체공(Holding) 및 비정밀접근(VOR/LOC/RNAV)을 훈련한 후 Oral CHK 1 및 단계평가를 실시한다.',
      'Stage 2 (Lesson 1~10 + Oral CHK 2): 정밀접근(ILS), 실패접근(Missed Approach), 선회접근(Circling), Partial Panel(부분계기) 계기접근, 통신두절(Lost Comm) 및 IFR Cross-Country(계기야외비행)를 훈련한 후 Oral CHK 2 및 최종 계기실기평가를 완료한다.',
    ],
    tables: [
      {
        caption: '부록 2-2 계기 실기 Stage 1 · Stage 2 레슨 구성',
        headers: ['단계 / Lesson', '장비 구분', '주요 훈련 및 평가 항목'],
        rows: [
          ['Stage 1 · L1 ~ 4', 'FTD / AC', 'Basic Attitude Instrument, Timed Turns, Constant Airspeed Climbs/Descents, Unusual Attitudes'],
          ['Stage 1 · L5 ~ 9', 'FTD / AC', 'VOR/RNAV Tracking, DME Arc, Holding Pattern Entries, Non-Precision Approaches (VOR/RNAV), Oral CHK 1 & Stage 1 CHK'],
          ['Stage 2 · L1 ~ 5', 'FTD / AC', 'ILS Precision Approach, Missed Approach, Circling Approach, Partial Panel Approaches'],
          ['Stage 2 · L6 ~ 10', 'AC (IFR XC)', 'IFR Cross-Country (SID/Enroute/STAR/Approach), Lost Comm & Emergency Procedures, Oral CHK 2 & Final Check'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-a016', label: '훈련운영기준 A016 FTD 현황', direction: 'upstream' },
      { targetSectionId: 'doc3-ch9-48', label: '교육규정 제48조 Simulator 운영', direction: 'upstream' },
      { targetSectionId: 'doc4-app3-1', label: '다음 과정: 부록 3 사업용과정', direction: 'lateral' },
    ],
    keywords: ['부록 2-2', '계기 실기', 'Stage 1 L1~9', 'Stage 2 L1~10', 'ILS', 'Partial Panel', 'Oral CHK'],
  },
  {
    id: 'doc4-app3-1',
    docId: 'doc4',
    chapter: '부록 3. 사업용 조종사과정 (CPL)',
    code: '부록 3-1',
    title: '사업용과정 학과교육 과목 운영계획서 (300h / 누적 515h)',
    pdfPage: 104,
    summary:
      '사업용 조종사과정 CPL 파트 300시간(국제·국내항공법규 30, 조종관련 30, 공중항법 60, 항공기상 60, 비행이론 60, 항공교통통신정보업무 45, 시험 15)의 세부 과목 계획을 수록합니다.',
    content: [
      '사업용 조종사과정 학과교육은 자가용과정(180h/215h) 기반 위에 영리운항·고성능 항공기 운용·승무원자원관리(CRM)·위협과오류관리(TEM) 및 국제항공법규 심화 지식을 배양하기 위한 7개 과목군으로 구성된다.',
    ],
    tables: [
      {
        caption: '부록 3-1 사업용과정 학과 과목 배정표 (CPL 파트 300h)',
        headers: ['과목명', '시간', '세부 교육 내용'],
        rows: [
          ['1. 국제·국내 항공법규', '30시간', 'ICAO 시카고협약 및 부속서(Annex 1·6·8), 항공안전법 사업용·운송사업 운항기준, 감항·사고조사'],
          ['2. 조종관련 (인적요인 · CRM/TEM)', '30시간', '인간공학(SHEL), 승무원자원관리(CRM), 위협·오류관리(TEM), 항공의사결정(ADM), 고고도 항공생리'],
          ['3. 공중항법', '60시간', '고속·장거리 항법계획, IFR/VFR 복합항로, GNSS/RNAV/RNP, 연료·교체비행장 계산, W&B 심화'],
          ['4. 항공기상', '60시간', '종관기상·제트기류, 상층일기도(500/300hPa) 분석, 뇌우·마이크로버스트·CAT 회피, 국내외 기상전문'],
          ['5. 비행이론', '60시간', '고성능/복잡항공기(가변피치 프로펠러·접이식착륙장치·터보/디젤계통) 공기역학, V-speed, 성능차트 정밀산출'],
          ['6. 항공교통·통신정보업무', '45시간', '국제항공통신, 공역통제·ATFM, AIP·NOTAM·비상수색구조 절차'],
          ['7. 학과 시험', '15시간', '과목별 중간·기말 및 수료 종합 학과평가'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-b001', label: '훈련운영기준 B001.d (510/150h)', direction: 'upstream' },
      { targetSectionId: 'doc3-ch10-50-uljin', label: '교육규정 제50조 울진 사업용과정', direction: 'upstream' },
      { targetSectionId: 'doc4-app3-2', label: '부록 3-2 사업용 실기 218h', direction: 'lateral' },
    ],
    keywords: ['부록 3-1', '사업용 학과', '300시간', '515시간', 'CRM', 'TEM', 'ICAO'],
  },
  {
    id: 'doc4-app3-2',
    docId: 'doc4',
    chapter: '부록 3. 사업용 조종사과정 (CPL)',
    code: '부록 3-2',
    title: '사업용과정 비행실기 운용계획 총괄표 (총 218h · Lesson 1~45)',
    pdfPage: 123,
    summary:
      '총 218시간 편성 체계로 Stage 1(Lesson 1~23 + Abnormal Dual-FTD + Oral CHK 1)과 Stage 2(Lesson 24~45 + Oral CHK 2)의 상업적 정밀기동·장거리 540km 야외·야간·복잡비행을 수록합니다.',
    content: [
      'Stage 1 (Lesson 1~23 + Abnormal Dual-FTD + Oral CHK 1): 사업용 조종사 수준의 높은 허용오차(PTS)로 Chandelles, Lazy Eights, Steep Spirals, Eights-on-Pylons, Power-off 180° Precision Approach & Landing, 복잡/고성능 계통 운용 및 FTD 비정상절차를 훈련한다.',
      'Stage 2 (Lesson 24~45 + Oral CHK 2): 장거리 Solo/Dual 야외비행(교육규정 제36조 540km·중간 2개 이상 공항 착륙 포함), 야간 비행 숙달, 계기 정밀성 보완 및 최종 사업용 실기평가 대비를 완료한다.',
    ],
    tables: [
      {
        caption: '부록 3-2 사업용 실기 총 218h Stage별 Lesson 구성',
        headers: ['Stage / Lesson', '구분', '핵심 실기 항목 (CPL PTS)'],
        rows: [
          ['Stage 1 · L1 ~ 12', 'Dual / Solo', 'High-precision Steep Turns, Chandelles, Lazy Eights, Steep Spirals, Power-off 180° Accuracy Landings'],
          ['Stage 1 · L13 ~ 23 + FTD', 'Dual / Abnormal FTD', 'Eights-on-Pylons, Accelerated Stalls, Abnormal Dual-FTD (계통고장/비상강하), Stage 1 Oral CHK 1 & Flight CHK'],
          ['Stage 2 · L24 ~ 36', 'XC / Night', '장거리 Cross-Country (540km·2공항 이상 착륙), Night Dual/Solo Takeoffs & Landings, Night Cross-Country'],
          ['Stage 2 · L37 ~ 45', 'Review / Final Check', '상업운항 시나리오 비행, 전 기동 PTS 오차 내 완성도 점검, Oral CHK 2 & 수료 최종실기평가'],
        ],
      },
    ],
    links: [
      { targetSectionId: 'doc2-b001', label: '훈련운영기준 B001.d (150h 기준)', direction: 'upstream' },
      { targetSectionId: 'doc3-ch9-36', label: '교육규정 제36조 야외비행 540km 기준', direction: 'upstream' },
      { targetSectionId: 'doc4-app4-1', label: '다음 과정: 부록 4 다발등급한정', direction: 'lateral' },
    ],
    keywords: ['부록 3-2', '사업용 실기', '218시간', 'Lesson 1~45', 'Chandelles', 'Lazy Eights', 'Power-off 180'],
  },
];
