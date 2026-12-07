export interface CountryProgram {
  title: string;
  desc: string;
  href: string;
  detail: string;
}

export const countryPrograms: CountryProgram[] = [
  {
    title: "미국 교과·AP",
    desc: "G1–G12 English Math, Algebra Geometry Calculus, AP",
    href: "/quote-us",
    detail:
      "학년별 미국 교과과정과 AP 전 과목을 다룹니다. Algebra·Geometry·Calculus 등 수학은 학년이 아니라 현재 진도에 맞춰 구성하며, 개념서+문제집+해설집으로 제공됩니다.",
  },
  {
    title: "영국",
    desc: "Year 1–13, GCSE, A-level, 11+, ISEB, UKiset",
    href: "/quote-uk",
    detail:
      "Year 1–13 전 학년 영국 교과과정과 GCSE·A-level·11+·ISEB·UKiset 입학시험까지 다룹니다. 과목과 Key Stage, 목표 시험을 확인한 뒤 맞춤 구성합니다.",
  },
  {
    title: "캐나다",
    desc: "Grade 1–12 English Math, senior streams",
    href: "/quote-ca",
    detail:
      "Grade 1–12 영어·수학을 캐나다 교과과정 기준으로 구성합니다. 주(province)별로 수학 상급 스트림(Advanced Functions, Calculus & Vectors 등) 커리큘럼이 달라 지역과 학년을 확인한 뒤 제작합니다.",
  },
  {
    title: "호주",
    desc: "Foundation–Year 12 English Maths, Methods / Specialist",
    href: "/quote-au",
    detail:
      "Foundation–Year 12 영어·수학을 호주 교육과정 기준으로 구성합니다. 수학은 Methods·Specialist 등 상급 스트림까지 대비 가능합니다.",
  },
];
