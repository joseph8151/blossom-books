// /quote 페이지 전용 가격 상수. 모든 값은 기존 페이지에서 이미 쓰이던
// 실제 가격을 그대로 옮긴 것이며, 이 리디자인에서 새로 만든 숫자는 없습니다.
import { flexibleVolumes, formatKRW } from "@/data/pricing";

export { flexibleVolumes, formatKRW };

export const SPECIAL_KRW = 390000;
export const SPECIAL_ADD = 100000; // CAT4 Special = 해당 구성 금액 + 100,000

// 2 Levels = 서로 다른 두 Level을 각 100P로 구성. 100P 단가(flexibleVolumes
// 기준 ₩190,000)가 바뀌면 이 값들도 함께 갱신해야 합니다 — 과거 100P가
// ₩150,000이던 시절 숫자(twoLevelsList: 300000)가 그대로 남아 있던 것을
// 현재 단가 기준으로 바로잡았습니다(2 × ₩190,000, 10% 할인 적용).
export const CAT4_PRICES = {
  oneLevel: 190000,
  twoLevelsList: 380000,
  twoLevels: 342000, // 10% 할인가
};

export const OOPT_PRICES = {
  p100: 190000,
  p200: 290000,
  p300: 390000,
};

export const COMBO_PRICES = {
  specialTwo: 780000,
  sibling: 780000,
  threeSubject: 870000,
};
