// ────────────────────────────────────────────────────────────
// 분량(페이지 수) 기반 가격 정책
// 60·100·200·300P는 바로 구매 가능, 300P 초과는 가격 문의(Price on Request).
// USD는 해외(PayPal) 결제용 근사값입니다.
// ────────────────────────────────────────────────────────────

export interface VolumeOption {
  pages: number;
  label: string; // "100P"
  priceKRW: number;
  priceUSD: number;
  tier: string; // "Quick Prep"
  tierKo: string;
  badge?: string; // "BEST VALUE"
  forWhom: string[]; // 추천 대상
  duration?: string; // 추천 준비 기간
}

export const volumeOptions: VolumeOption[] = [
  {
    pages: 60,
    label: "60P",
    priceKRW: 150000,
    priceUSD: 110,
    tier: "Quick Check",
    tierKo: "빠른 핵심 점검",
    duration: "시험 직전 · 초단기",
    forWhom: [
      "시험이 며칠 앞으로 다가온 학생",
      "핵심 유형만 아주 짧게 확인하고 싶은 학생",
      "본 교재 전 맛보기로 시작하고 싶은 경우",
    ],
  },
  {
    pages: 100,
    label: "100P",
    priceKRW: 190000,
    priceUSD: 140,
    tier: "Essential Prep",
    tierKo: "핵심 유형 빠르게",
    duration: "시험 임박 · 단기",
    forWhom: [
      "시험까지 시간이 많지 않은 학생",
      "주요 유형을 빠르게 확인하고 싶은 학생",
      "특정 영역을 단기간 보완하고 싶은 학생",
    ],
  },
  {
    pages: 200,
    label: "200P",
    priceKRW: 290000,
    priceUSD: 212,
    tier: "Complete Prep",
    tierKo: "충분한 실전 대비",
    badge: "RECOMMENDED",
    duration: "약 2–4주 표준 준비",
    forWhom: [
      "시험 유형을 충분히 연습하고 싶은 학생",
      "기본적인 실전 대비가 필요한 학생",
      "여러 유형을 균형 있게 연습하고 싶은 학생",
    ],
  },
  {
    pages: 300,
    label: "300P",
    priceKRW: 390000,
    priceUSD: 285,
    tier: "Intensive Prep",
    tierKo: "집중 반복·심화",
    duration: "4주 이상 · 심화 준비",
    forWhom: [
      "시험 전 충분한 문제량이 필요한 학생",
      "여러 영역의 반복 학습이 필요한 학생",
      "보다 집중적인 Prep이 필요한 학생",
    ],
  },
];

// 분량 선택형 상품의 전체 옵션 (60 → 100 → 200 → 300)
export const flexibleVolumes: VolumeOption[] = [...volumeOptions];

// SR Reading Prep(종합 문제집) 전용 분량 — 60/100/200/300P 기본 라인과는 별도로,
// SR 점수대별 종합 대비에 맞춘 150/200/300P 구성입니다.
export const srVolumes: VolumeOption[] = [
  {
    pages: 150,
    label: "150P",
    priceKRW: 235000,
    priceUSD: 170,
    tier: "SR Comprehensive",
    tierKo: "SR 유형 종합",
    duration: "약 3~4주",
    forWhom: [
      "SR 문제 유형에 아직 익숙하지 않은 학생",
      "SR 독해 전 유형을 빠르게 한 번 훑고 싶은 학생",
      "정기 SR 테스트를 앞두고 있는 학생",
    ],
  },
  {
    pages: 200,
    label: "200P",
    priceKRW: 275000,
    priceUSD: 200,
    tier: "SR Extended",
    tierKo: "SR 반복·심화",
    badge: "RECOMMENDED",
    duration: "약 5~6주",
    forWhom: [
      "SR 점수가 특정 구간에서 정체되어 있는 학생",
      "약한 유형을 반복 연습으로 보완하고 싶은 학생",
      "다음 SR 레벨까지 준비 기간이 넉넉한 학생",
    ],
  },
  {
    pages: 300,
    label: "300P",
    priceKRW: 355000,
    priceUSD: 260,
    tier: "SR Complete",
    tierKo: "SR 전 유형 마스터",
    duration: "8주 이상 · 장기 심화",
    forWhom: [
      "SR 상위 레벨을 목표로 전 유형을 마스터하고 싶은 학생",
      "장기간 집중적으로 SR을 준비하는 학생",
      "충분한 반복과 심화까지 원하는 학생",
    ],
  },
];

// MAP Growth 전용 할인가 — quote-international-school(카카오톡 전용 비공개
// 견적 페이지)의 MapSection에서만 사용합니다. 공개 /books 상품
// (map-growth-workbook)의 기본 가격(volumeOptions)에는 영향을 주지
// 않습니다. 100P를 ₩150,000으로 낮추고, 나머지 60/200/300P도 모두
// 동일하게 ₩40,000씩 할인해 분량별 가격 차이(균형)를 그대로 유지합니다.
export const mapVolumes: VolumeOption[] = [
  {
    pages: 60,
    label: "60P",
    priceKRW: 110000,
    priceUSD: 81,
    tier: "Quick Check",
    tierKo: "빠른 핵심 점검",
    duration: "시험 직전 · 초단기",
    forWhom: [
      "시험이 며칠 앞으로 다가온 학생",
      "핵심 유형만 아주 짧게 확인하고 싶은 학생",
      "본 교재 전 맛보기로 시작하고 싶은 경우",
    ],
  },
  {
    pages: 100,
    label: "100P",
    priceKRW: 150000,
    priceUSD: 110,
    tier: "Essential Prep",
    tierKo: "핵심 유형 빠르게",
    duration: "시험 임박 · 단기",
    forWhom: [
      "시험까지 시간이 많지 않은 학생",
      "주요 유형을 빠르게 확인하고 싶은 학생",
      "특정 영역을 단기간 보완하고 싶은 학생",
    ],
  },
  {
    pages: 200,
    label: "200P",
    priceKRW: 250000,
    priceUSD: 183,
    tier: "Complete Prep",
    tierKo: "충분한 실전 대비",
    badge: "RECOMMENDED",
    duration: "약 2–4주 표준 준비",
    forWhom: [
      "시험 유형을 충분히 연습하고 싶은 학생",
      "기본적인 실전 대비가 필요한 학생",
      "여러 유형을 균형 있게 연습하고 싶은 학생",
    ],
  },
  {
    pages: 300,
    label: "300P",
    priceKRW: 350000,
    priceUSD: 256,
    tier: "Intensive Prep",
    tierKo: "집중 반복·심화",
    duration: "4주 이상 · 심화 준비",
    forWhom: [
      "시험 전 충분한 문제량이 필요한 학생",
      "여러 영역의 반복 학습이 필요한 학생",
      "보다 집중적인 Prep이 필요한 학생",
    ],
  },
];

// MAP Growth 영어+수학 콤보 — quote-map 전용. 두 과목을 각각 동일 분량으로
// 함께 구매할 때 적용되는 번들가입니다(예: 100P 콤보 = 영어 100P + 수학
// 100P). 각 과목을 mapVolumes로 따로 구매하는 것보다 낮은 가격입니다.
export const mapComboVolumes: { pages: number; label: string; priceKRW: number; priceUSD: number }[] = [
  { pages: 100, label: "100P", priceKRW: 190000, priceUSD: 139 },
  { pages: 200, label: "200P", priceKRW: 290000, priceUSD: 212 },
  { pages: 300, label: "300P", priceKRW: 360000, priceUSD: 263 },
];

// 퀵 에디션(Quick Edition) — 레벨테스트 과목별 분리 견적(영어·국어·수학,
// quote-level-test-*)과 메인 홈페이지 프로모션에서 노출하는 소분량
// 구성입니다. 전 영역을 다 담기보다 레벨테스트에서 가장 자주 나오는
// 핵심 유형만 엄선해 구성한 버전입니다.
export const quickVersionOptions: VolumeOption[] = [
  {
    pages: 20,
    label: "20P",
    priceKRW: 90000,
    priceUSD: 66,
    tier: "Quick Edition",
    tierKo: "엄선 퀵 에디션",
    duration: "당일~2일 내 아주 짧게",
    forWhom: [
      "교재 스타일·난이도부터 먼저 확인하고 싶은 경우",
      "반 배정이 임박해 핵심 유형만 짧게 점검하고 싶은 학생",
    ],
  },
  {
    pages: 40,
    label: "40P",
    priceKRW: 130000,
    priceUSD: 95,
    tier: "Quick Edition+",
    tierKo: "엄선 퀵 에디션 플러스",
    duration: "2~3일 내 짧게",
    forWhom: [
      "20P보다 조금 더 폭넓게 핵심 유형을 확인하고 싶은 경우",
      "본 교재 전 단계로 연습량을 조금 더 늘리고 싶은 학생",
    ],
  },
];

// 진입(Starter) 상품 — 영어 레벨테스트 상품에만 제공하는 소분량 진입 구성
export const starterOption: VolumeOption = {
  pages: 25,
  label: "25P",
  priceKRW: 89000,
  priceUSD: 65,
  tier: "Starter Prep",
  tierKo: "부담 없이 시작",
  forWhom: [
    "처음이라 교재 품질을 먼저 확인하고 싶은 경우",
    "핵심 유형만 아주 짧게 점검하고 싶은 학생",
    "본 교재 전 맛보기로 시작하고 싶은 경우",
  ],
};

// 300P 초과(SR Reading Prep도 동일) — 가격 문의
export const extendedOption = {
  label: "400P+",
  tier: "Extended Prep",
  tierKo: "장기·심화·특수 구성",
  forWhom: [
    "장기 집중 준비가 필요한 경우",
    "추가 영역 또는 더 많은 실전 문제가 필요한 경우",
    "특수 시험 및 별도 구성",
  ],
};

export const fromPriceKRW = volumeOptions[0].priceKRW; // 150,000 — "₩150,000부터"

export const priceDisclaimer =
  "시험 유형, 과목 및 구성에 따라 일부 상품은 별도 안내될 수 있습니다.";

export const pricingReassurance =
  "필요한 만큼 선택하세요. 시험까지 남은 기간과 현재 실력에 따라 필요한 학습량은 달라질 수 있으며, 더 많은 페이지가 항상 더 좋은 선택은 아닙니다.";

export function formatKRW(n: number): string {
  return `₩${n.toLocaleString("ko-KR")}`;
}

export function volumeByPages(pages: number): VolumeOption | undefined {
  return flexibleVolumes.find((v) => v.pages === pages) ?? srVolumes.find((v) => v.pages === pages);
}
