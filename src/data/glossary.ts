import { GlossaryTerm } from '../types/ebook';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'term-accountable-manager',
    term: '책임관리자',
    english: 'Accountable Manager',
    aliases: ['책임관리자(Accountable Manager)'],
    category: '조직·자격',
    definition:
      '전문교육기관의 인적·재정적 자원 배분과 항공안전·품질보증·법령 준수에 대한 최종 책임을 지는 대표자입니다. 현행 훈련운영기준 A007 기준 한국항공대학교 비행교육원장(김완태)이 지정되어 있습니다.',
    relatedSectionIds: ['doc2-a002', 'doc2-a007', 'doc3-ch2-8'],
  },
  {
    id: 'term-ato',
    term: '전문교육기관',
    english: 'Approved Training Organization (ATO)',
    aliases: ['ATO'],
    category: '규정·시스템',
    definition:
      '항공안전법 제48조에 따라 국토교통부장관의 지정을 받아 조종사 등 항공종사자를 양성하는 교육기관입니다. 한국항공대학교 비행교육원의 지정번호는 1986-ATO-F-001-04입니다.',
    relatedSectionIds: ['doc1-cert-overview', 'doc2-a001', 'doc2-a002', 'doc3-ch1-2'],
  },
  {
    id: 'term-trspecs',
    term: '훈련운영기준',
    english: 'Training Specifications (TrSpecs)',
    category: '규정·시스템',
    definition:
      '전문교육기관 지정서에 부속되어 인가 항공기, 비행훈련장치(FTD), 분교, 정원, 교육과정별 최소시간, 위·수탁 계약, 정비 및 품질보증 조건을 구체적으로 규정한 공식 인가 문서(문서 2)입니다.',
    relatedSectionIds: ['doc1-cert-overview', 'doc2-a001', 'doc2-a002', 'doc2-b001'],
  },
  {
    id: 'term-satellite-base',
    term: '분교',
    english: 'Satellite Training Base',
    aliases: ['분교장'],
    category: '조직·자격',
    definition:
      '고양 본교 외에 국토교통부 인가를 받아 실제 비행훈련을 수행하는 훈련 거점입니다. 정석비행장의 제주비행훈련원과 울진비행장의 울진비행훈련원이 이에 해당합니다.',
    relatedSectionIds: ['doc2-a001', 'doc2-a008', 'doc3-ch1-2', 'doc3-ch2-8'],
  },
  {
    id: 'term-chief-instructor',
    term: '주임교관',
    english: 'Chief Flight Instructor',
    category: '조직·자격',
    definition:
      '훈련원 또는 과정별 비행·학과 교육의 표준화를 총괄하고 단계평가(Stage Check), 단독비행(Solo) 승인, 보강훈련(OPTION) 부여 및 소속 교관 지도를 담당하는 선임 교관입니다.',
    relatedSectionIds: ['doc2-a002', 'doc3-ch2-9', 'doc3-ch7-31', 'doc3-ch9-43', 'doc3-ch11-59'],
  },
  {
    id: 'term-flight-instructor',
    term: '실기교관',
    english: 'Flight Instructor',
    aliases: ['비행실기교관', '비행교관'],
    category: '조직·자격',
    definition:
      '조종교육증명(CFI)을 보유하고 신입 교관 임용교육(제10조/부록 6)을 수료하여 항공기 또는 FTD에서 비행실기 및 일일평가를 지도하는 교관입니다.',
    relatedSectionIds: ['doc2-a002', 'doc2-a013', 'doc3-ch2-9', 'doc3-ch2-10', 'doc4-app6-1'],
  },
  {
    id: 'term-ground-instructor',
    term: '학과교관',
    english: 'Ground Instructor',
    category: '조직·자격',
    definition:
      '각 교육과정별 항공법규, 공중항법, 공중기상, 비행이론, 관제통신 등 이론 학과목 강의 및 학과평가를 담당하는 교관입니다(1일 8h/주 30h 제한).',
    relatedSectionIds: ['doc2-a002', 'doc3-ch2-9', 'doc3-ch6-25', 'doc3-ch8-32'],
  },
  {
    id: 'term-designated-examiner',
    term: '실기시험관',
    english: 'Designated Practical Examiner',
    aliases: ['실기평가관'],
    category: '조직·자격',
    definition:
      '항공안전법 시행규칙 별표 12의 자격요건을 갖추어 지정된 평가관으로, 과정 수료 전 최종실기평가(Final Check)를 수행하며 신상 변동 시 15일 이내 ATIMS 보고 대상입니다.',
    relatedSectionIds: ['doc2-a002', 'doc2-a012', 'doc3-ch2-9', 'doc3-ch7-31'],
  },
  {
    id: 'term-daily-eval',
    term: '일일평가',
    english: 'Daily Evaluation',
    category: '교육·평가',
    definition:
      '매 비행 Lesson 종료 시 담당 실기교관이 훈련생의 기동별 수행 수준과 안전의식을 점검·기록하는 상시 평가입니다.',
    relatedSectionIds: ['doc3-ch7-27', 'doc3-ch11-59', 'doc4-app1-2'],
  },
  {
    id: 'term-oral-check',
    term: '구술평가',
    english: 'Oral Check',
    aliases: ['Oral CHK'],
    category: '교육·평가',
    definition:
      '단계평가 또는 최종실기평가 비행에 앞서 항공기 계통, 기상, 법규, 비상절차 및 항법 지식을 구두로 검증하는 지상 평가입니다.',
    relatedSectionIds: ['doc2-a013', 'doc3-ch7-27', 'doc4-app1-2', 'doc4-app2-2'],
  },
  {
    id: 'term-stage-check',
    term: '단계평가',
    english: 'Stage Check',
    category: '교육·평가',
    definition:
      '각 교육과정의 Stage(단계)를 마칠 때 다음 단계 진급 또는 단독 야외비행 적합 여부를 주임교관·지정평가관이 종합 검증하는 평가입니다.',
    relatedSectionIds: ['doc3-ch7-27', 'doc3-ch7-31', 'doc4-app1-2', 'doc4-app2-2'],
  },
  {
    id: 'term-final-check',
    term: '최종평가',
    english: 'Final Check / End-of-Course Test',
    category: '교육·평가',
    definition:
      '교육과정 수료 요건을 최종 확인하기 위해 실기시험관이 수행하는 종합 실기평가로, 불합격 시 최대 2차 재시험까지 제한됩니다.',
    relatedSectionIds: ['doc2-a012', 'doc3-ch7-27', 'doc3-ch7-31'],
  },
  {
    id: 'term-recheck',
    term: '재평가',
    english: 'Re-check',
    aliases: ['2차 재시험'],
    category: '교육·평가',
    definition:
      '학과·구술·단계·최종평가 불합격 시 보강훈련(OPTION) 이수 후 다시 응시하는 평가입니다. 훈련운영기준 A012에 따라 재시험은 최대 2차까지 허용됩니다.',
    relatedSectionIds: ['doc2-a012', 'doc3-ch7-27', 'doc3-ch7-31', 'doc3-ch11-59'],
  },
  {
    id: 'term-hobbs',
    term: 'HOBBS Meter',
    english: 'Hobbs Hour Meter',
    aliases: ['HOBBS'],
    category: '비행·운항',
    definition:
      '항공기 엔진 가동 또는 유압·오일압 작동 시간을 기록하는 적산계기로, 교육규정 제36조에 따라 교육원의 공식 비행시간 산정 기준이 됩니다.',
    relatedSectionIds: ['doc3-ch9-36', 'doc3-ch9-43'],
  },
  {
    id: 'term-familiarization',
    term: '관숙비행',
    english: 'Familiarization Flight',
    category: '비행·운항',
    definition:
      '신규 교관 또는 훈련생이 공역 지형, 장주 절차, 기종 특성 및 공항 환경을 익히기 위해 실시하는 비행입니다.',
    relatedSectionIds: ['doc3-ch9-36'],
  },
  {
    id: 'term-cockpit-time',
    term: 'Cockpit Time',
    english: 'Observer / Back-seat Cockpit Time',
    category: '비행·운항',
    definition:
      '다른 훈련생의 교육비행 시 후방석에 탑승하여 비행절차와 무선통신을 참관 학습하는 시간으로, 법정 조종경력시간과는 구분하여 관리됩니다.',
    relatedSectionIds: ['doc3-ch9-36'],
  },
  {
    id: 'term-ftd',
    term: 'FTD',
    english: 'Flight Training Device (비행훈련장치)',
    aliases: ['RTD', '모의비행훈련장치', 'Simulator'],
    category: '비행·운항',
    definition:
      '국토교통부(지방항공청)의 인가를 받아 계기비행, 비정상절차, 다발엔진 고장(OEI) 등을 훈련하는 모의비행훈련장치입니다(본교 SRAA 2025-006, 제주 SRAA 2015-010, 울진 BRAA 2013-002 등 6대 인가).',
    relatedSectionIds: ['doc2-a016', 'doc3-ch9-48', 'doc4-app1-2b', 'doc4-app2-2', 'doc4-app4-2'],
  },
  {
    id: 'term-solo',
    term: '단독비행',
    english: 'Solo Flight (Initial / Local / Cross-Country)',
    aliases: ['Solo', 'Initial Solo'],
    category: '비행·운항',
    definition:
      '교관 동승 없이 훈련생 단독으로 기장을 수행하는 비행으로, Initial Solo(최초 장주 단독), Local Solo(공역 단독), Cross-Country Solo(야외 단독) 단계마다 교관·주임교관 승인이 필수입니다.',
    relatedSectionIds: ['doc3-ch9-36', 'doc3-ch9-46', 'doc4-app1-2', 'doc4-app1-2b'],
  },
  {
    id: 'term-ipqc',
    term: 'IPQC',
    english: 'Individual Pilot Qualification Card (개인기량 관리)',
    category: '교육·평가',
    definition:
      '조종사 개인별 비행기량 평가 결과와 취약과목, 보강 이력 및 자격 유효성을 지속적으로 추적·관리하는 교육원의 기량관리 기록 체계입니다.',
    relatedSectionIds: ['doc3-ch3-15', 'doc3-ch11-59'],
  },
  {
    id: 'term-atims',
    term: 'ATIMS',
    english: 'Aviation Training Information Management System (kaa.atims.kr)',
    aliases: ['www.kaa.atims.kr', '항공안전정보시스템'],
    category: '규정·시스템',
    definition:
      '국토교통부 전문교육기관 학사보고 전산시스템으로, 입과 7일 이내·수료 10일 이내 학사보고 및 실기시험관 변동 15일 이내 보고에 사용됩니다.',
    relatedSectionIds: ['doc2-a012', 'doc2-a026', 'doc3-ch3-17'],
  },
  {
    id: 'term-sms',
    term: 'SMS',
    english: 'Safety Management System (안전관리시스템)',
    category: '규정·시스템',
    definition:
      '항공안전 위험요인을 사전에 식별·평가·경감하기 위한 조직적 안전관리 체계로, 항공안전관리실장이 총괄하고 안전위원회(제65조)를 통해 운영됩니다.',
    relatedSectionIds: ['doc2-a006', 'doc3-ch2-8', 'doc3-ch12-63'],
  },
  {
    id: 'term-qa',
    term: '품질보증시스템',
    english: 'Quality Assurance System (QA)',
    aliases: ['품질심사'],
    category: '규정·시스템',
    definition:
      '교육훈련 과정이 훈련운영기준(E001)과 교육규정(제8장)에 부합하는지 연 1회 이상 내부 품질심사 및 교관평가를 통해 검증·개선하는 관리 체계입니다.',
    relatedSectionIds: ['doc2-e001', 'doc2-b004', 'doc3-ch2-8', 'doc3-ch8-32'],
  },
  {
    id: 'term-adm-tem',
    term: 'ADM · CRM · TEM',
    english: 'Aeronautical Decision Making / Crew Resource Management / Threat & Error Management',
    aliases: ['ADM', 'CRM', 'TEM'],
    category: '비행·운항',
    definition:
      '항공운항 중 위험요인과 인적오류를 선제적으로 관리하는 항공의사결정(ADM), 승무원자원관리(CRM), 위협·오류관리(TEM) 핵심 안전 역량입니다.',
    relatedSectionIds: ['doc3-ch2-10', 'doc4-app3-1'],
  },
  {
    id: 'term-pts',
    term: 'PTS',
    english: 'Practical Test Standards (실기시험 표준)',
    category: '교육·평가',
    definition:
      '각 조종사 자격(자가용·계기·사업용·다발·교관)별 실기시험 기동의 허용오차(고도·속도·기수방위 등)와 합격 기준을 정한 표준입니다.',
    relatedSectionIds: ['doc3-ch7-27', 'doc3-ch10-52-1', 'doc4-app1-2', 'doc4-app3-2'],
  },
  {
    id: 'term-mel-oei',
    term: 'MEL · OEI · Vmc',
    english: 'Multi-Engine Land / One Engine Inoperative / Minimum Control Speed',
    aliases: ['DA-42NG', '육상다발', 'OEI', 'Vmc'],
    category: '비행·운항',
    definition:
      '육상다발(MEL, 본교 DA-42NG HL2035) 등급한정 훈련의 핵심 개념으로, 일발 부작동(OEI) 상태에서의 조종 특성 및 최저조종가능속도(Vmc) 관리 절차를 의미합니다.',
    relatedSectionIds: ['doc2-a003', 'doc2-b001', 'doc3-ch10-50-uljin', 'doc4-app4-1'],
  },
  {
    id: 'term-imsafe',
    term: 'IM SAFE',
    english: 'Illness, Medication, Stress, Alcohol, Fatigue, Emotion',
    category: '비행·운항',
    definition:
      '교육규정 제58조에 따라 훈련생이 매 비행 전 비행연구노트 작성 시 자신의 신체적·심리적 비행 적합성을 확인하는 6단계 자가점검 기준입니다.',
    relatedSectionIds: ['doc3-ch11-58'],
  },
  {
    id: 'term-option',
    term: '보강훈련',
    english: 'Optional / Remedial Training (OPTION)',
    aliases: ['OPTION'],
    category: '교육·평가',
    definition:
      '일일평가·단계평가 또는 최종평가에서 기량 미달이 확인된 훈련생에게 주임교관 승인 하에 부여하는 추가 지상·비행 보강훈련입니다.',
    relatedSectionIds: ['doc3-ch7-31', 'doc3-ch11-59'],
  },
];
