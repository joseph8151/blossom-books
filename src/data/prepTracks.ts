import { Product } from "@/lib/types";

export interface PrepTrack {
  slug: string;
  name: string; // 예: "SR Reading"
  ko: string; // 부제
  intro: string;
  forWhom: string[];
  areas: { area: string; items: string[] }[];
  howWePrepare: string;
  steps: string[]; // 준비 순서 — 단계별 학습 가이드
  faq: { q: string; a: string }[];
  match: (p: Product) => boolean;
  booksTrack?: string; // /books?track= 필터
  srPricing?: boolean; // true면 분량/가격 섹션에 SR 전용(150/200/300P) 가격을 보여줍니다.
  whyUs?: { heading: string; body: string }[]; // "왜 블러섬북스인가" 섹션 — 지정한 트랙에만 노출됩니다.
  gradeSubjects?: { grade: string; subjects: { subject: string; topics: string[]; detail: string }[] }[]; // 학년·과목 선택형 탐색기 — 지정한 트랙에만 노출됩니다.
}

export const prepTracks: PrepTrack[] = [
  {
    slug: "sr",
    name: "SR Reading Prep",
    ko: "SR / Reading Level 대비",
    intro:
      "SR(Reading Level) 준비의 핵심은 지문을 많이 읽는 것만이 아니라, SR에서 요구되는 독해 유형에 익숙해지는 것입니다. Blossom Books는 학생의 현재 읽기 수준을 기준으로 Main Idea·Inference·Vocabulary in Context 등 SR 독해 유형을 단계적으로 연습하도록 구성합니다.",
    forWhom: [
      "SR 점수가 정체되어 있는 학생",
      "책은 읽지만 SR 문제 유형에 약한 학생",
      "현재 읽기 수준에 맞는 지문으로 연습하고 싶은 학생",
    ],
    areas: [
      { area: "Reading", items: ["Main Idea", "Supporting Details", "Inference", "Vocabulary in Context", "Author's Purpose", "Cause & Effect"] },
    ],
    howWePrepare:
      "다양한 길이·난이도의 독립 제작 지문으로 유형별 연습을 제공하고, 정답 근거를 지문에서 찾는 습관을 기르도록 한글 상세해설을 함께 제공합니다.",
    steps: [
      "현재 SR 점수와 최근 정체 구간을 확인합니다.",
      "무료 샘플로 지문 난이도와 유형이 학생 수준과 맞는지 먼저 확인합니다.",
      "Main Idea·Inference 등 자주 틀리는 유형부터 우선 연습합니다.",
      "해설로 오답 이유를 확인하며 정답 근거를 지문에서 찾는 습관을 기릅니다.",
      "일정 분량 완료 후 재진단하며 다음 분량을 조정합니다.",
    ],
    faq: [
      { q: "우리 아이 SR 수준과 난이도가 맞나요?", a: "학년과 현재 Reading Level을 알려주시면 적합한 구성을 안내해 드립니다. 구매 전 무료 샘플로 난이도를 직접 확인하실 수 있습니다." },
      { q: "SR 점수가 오르나요?", a: "점수 상승을 보장하지는 않습니다. 다만 자주 실수하는 유형을 반복 연습하며 문제에서 무엇을 묻는지 먼저 파악하는 훈련에 집중합니다." },
      { q: "몇 페이지부터 시작하면 좋을까요?", a: "처음이라면 100P로 유형에 익숙해진 뒤, 정체가 심한 경우 200P·300P로 반복량을 늘리시길 권합니다." },
    ],
    match: (p) => /SR/i.test(p.examOrCurriculum) || (p.track === "level-test" && /Reading|English/i.test(p.subject)),
    booksTrack: "level-test",
    srPricing: true,
    whyUs: [
      {
        heading: "문항 구조를 분석해 설계합니다",
        body: "시험에서 자주 요구되는 질문 유형과 헷갈리기 쉬운 선택지 구성을 분석해 문제를 설계합니다. 문제를 많이 푸는 것보다, 같은 방식으로 정확히 푸는 연습에 초점을 둡니다.",
      },
      {
        heading: "해설이 있어야 2점대를 넘어설 수 있습니다",
        body: "2점대까지는 감으로 맞히는 경험도 어느 정도 가능하지만, 3점대부터는 해설 없는 학습이 한계를 드러냅니다. 정답 설명과 오답이 선택되는 이유, 자주 나오는 사고 실수를 함께 설명해 혼자 공부해도 ‘왜 이 답은 안 되는지’ 스스로 이해할 수 있도록 구성했습니다.",
      },
      {
        heading: "외부 자료를 모은 교재가 아닙니다",
        body: "해외 명문대 출신, 업계 경력이 풍부한 강사진이 점수 구간별 학습 특징을 반영해 직접 구성합니다. 모든 지문은 원어민 감수를 거쳐 자연스러운 문장 흐름을 점검하며, 시험용이라도 과도하게 인위적인 문장은 지양합니다.",
      },
      {
        heading: "과외 없이도 가능하도록 설계했습니다",
        body: "과외가 효과적인 이유는 문제를 푸는 과정의 사고 흐름을 설명해 주기 때문입니다. 그 설명 과정을 해설에 글로 정리해, 혼자서도 개념을 익히고 반복되는 실수를 줄이며 다음 점수 구간을 준비할 수 있도록 했습니다.",
      },
    ],
  },
  {
    slug: "level-test",
    name: "Academy Placement Test Prep",
    ko: "학원·학교 레벨테스트 대비",
    intro:
      "학원 레벨테스트는 학년이 아니라 학원·학교마다 고유한 기준으로 출제됩니다. 같은 학년이라도 목표 학원과 현재 레벨에 따라 필요한 영역과 난이도가 다릅니다. Blossom Books는 영어·국어·수학 레벨테스트를 과목별로 나누어, 학생의 현재 수준과 지원 학원(또는 학교)에 맞춰 구성합니다.",
    forWhom: [
      "신규 입학 또는 반 배정을 앞둔 학생",
      "현재 레벨이 애매해 어떤 반으로 배정될지 궁금한 학생",
      "지원 학원의 출제 유형에 맞춰 집중적으로 준비하고 싶은 학생",
    ],
    areas: [
      { area: "영어 레벨테스트", items: ["Reading", "Vocabulary", "Grammar", "Writing", "Interview"] },
      { area: "국어 레벨테스트", items: ["문해력", "어휘", "핵심 요지", "내용 파악", "추론", "구조 파악"] },
      { area: "수학 레벨테스트", items: ["연산", "사고력", "문제 해결", "학년별 심화", "입학·반배정용 문제"] },
    ],
    howWePrepare:
      "학년이 아니라 지원 학원(또는 학교)과 현재 레벨을 먼저 확인합니다. 학원마다 Reading 비중이 크거나 Vocabulary·Grammar·Writing이 포함되는 등 구성이 다르므로, 확인되는 경우 해당 학원 유형을 기준으로 제작하고 유형이 명확하지 않으면 일반 레벨테스트 대비 구성으로 준비합니다.",
    steps: [
      "지원 학원(또는 학교)명과 학생 학년을 확인합니다.",
      "무료 샘플로 난이도와 유형이 학생 수준과 맞는지 먼저 확인합니다.",
      "영어·국어·수학 중 필요한 과목만 선택해 구성합니다.",
      "약한 영역(Vocabulary, 추론 등) 위주로 반복 연습합니다.",
      "모의 인터뷰·서술형까지 포함된 경우 실전처럼 연습합니다.",
    ],
    faq: [
      { q: "학원명을 몰라도 준비할 수 있나요?", a: "네, 일반적인 레벨테스트 대비 구성으로 준비할 수 있습니다. 다만 지원 학원명을 알려주시면 해당 학원 출제 유형에 맞춰 더 정확하게 구성해 드립니다." },
      { q: "영어·국어·수학을 같이 준비할 수 있나요?", a: "네, 필요한 과목만 선택해 조합할 수 있습니다. 세 과목을 모두 준비하실 필요는 없습니다." },
      { q: "SR 테스트도 여기서 준비하나요?", a: "SR(Reading Level)은 별도 가이드에서 더 자세히 안내합니다." },
    ],
    match: (p) => p.track === "level-test",
    booksTrack: "level-test",
  },
  {
    slug: "map",
    name: "MAP Prep",
    ko: "MAP Growth 대비",
    intro:
      "MAP은 학업 성취와 성장을 측정하는 시험으로, 영어(Reading·Language Usage)와 수학 영역을 다룹니다. Blossom Books는 학년 수준에 맞춰 영역별 문제 유형을 균형 있게 연습하도록 구성합니다.",
    forWhom: [
      "국제학교 입학·편입을 위해 MAP을 준비하는 학생",
      "MAP 유형에 익숙해지고 싶은 학생",
      "영어와 수학을 함께 점검하고 싶은 학생",
    ],
    areas: [
      { area: "Reading & Language", items: ["Reading Comprehension", "Vocabulary", "Language Usage", "Informational Text"] },
      { area: "Math", items: ["Operations", "Algebraic Thinking", "Geometry", "Measurement", "Data"] },
    ],
    howWePrepare:
      "MAP 출제 영역을 학년 수준에 맞춰 구성하고, 오답을 반복 연습하며 독해 속도와 어휘를 함께 다집니다. 공식 NWEA 문항을 복제하지 않습니다.",
    steps: [
      "학년과 목표 학교의 입학 기준 점수를 확인합니다.",
      "Reading·Language·Math 중 상대적으로 약한 영역을 먼저 파악합니다.",
      "약한 영역 위주로 유형 연습을 시작하고, 균형 잡힌 학생은 전 영역을 고르게 연습합니다.",
      "오답 노트를 활용해 반복되는 실수 패턴을 점검합니다.",
      "시험일이 가까워지면 실전 시간 배분 연습으로 마무리합니다.",
    ],
    faq: [
      { q: "학년별로 다른가요?", a: "네. 학년에 맞는 영역과 난이도로 구성하며, 세부 구성은 상담으로 안내해 드립니다." },
      { q: "영어와 수학을 같이 준비해야 하나요?", a: "학교마다 반영 비중이 달라 다릅니다. 지원하려는 학교의 입학 기준을 확인하신 뒤, 필요한 과목만 선택해 준비하실 수 있습니다." },
    ],
    match: (p) => /MAP/i.test(p.examOrCurriculum),
    booksTrack: "admissions",
  },
  {
    slug: "cat4",
    name: "CAT4 Prep",
    ko: "CAT4 대비",
    intro:
      "CAT4는 언어·비언어·수리·공간 추론 능력을 평가하는 시험입니다. 단순 영어 독해가 아니라 각 추론 영역에 맞는 문제 유형을 고르게 연습해야 합니다.",
    forWhom: [
      "국제학교 입학을 위해 CAT4를 준비하는 학생",
      "추론 유형(도형·패턴·수열 등)이 낯선 학생",
    ],
    areas: [
      { area: "Reasoning", items: ["Verbal Reasoning", "Non-Verbal Reasoning", "Quantitative Reasoning", "Spatial Reasoning"] },
    ],
    howWePrepare:
      "네 개 추론 영역을 균형 있게 담아, 각 영역의 대표 문제 스타일에 익숙해지도록 구성합니다. 도형·패턴 문항은 교육 평가 자료 수준으로 정밀하게 제작합니다.",
    steps: [
      "네 개 추론 영역 중 학생이 낯설어하는 유형을 먼저 확인합니다.",
      "비언어·공간 추론처럼 익숙하지 않은 영역부터 유형 연습을 시작합니다.",
      "영역별로 대표 문제 스타일을 반복해 패턴을 읽는 감각을 기릅니다.",
      "네 영역을 고르게 접했는지 점검하고 부족한 영역을 보충합니다.",
    ],
    faq: [
      { q: "영어 실력만으로 준비되나요?", a: "CAT4는 영어 독해 외에도 비언어·수리·공간 추론이 포함되므로, 각 영역의 유형 연습이 필요합니다." },
      { q: "도형·패턴 문제는 어떻게 연습하나요?", a: "실제 평가 자료 수준으로 제작한 비언어·공간 추론 문제를 통해, 규칙을 찾는 접근 방식 자체를 반복 연습합니다." },
    ],
    match: (p) => /CAT4/i.test(p.examOrCurriculum),
    booksTrack: "admissions",
  },
  {
    slug: "isee",
    name: "ISEE Prep",
    ko: "ISEE 대비",
    intro:
      "ISEE는 미국 사립학교 입학시험으로, Lower·Middle·Upper 레벨마다 난이도가 다른 Verbal Reasoning·Reading Comprehension·Quantitative Reasoning·Mathematics Achievement 4개 영역과 Essay로 구성됩니다. Blossom Books는 레벨별 출제 형식에 맞춰 영역별 문제를 제공합니다.",
    forWhom: [
      "미국 사립학교(Private/Independent School) 입학을 준비하는 학생",
      "Lower·Middle·Upper 중 본인 레벨의 출제 형식을 먼저 확인하고 싶은 학생",
      "Verbal·Quantitative 중 특정 영역이 약한 학생",
    ],
    areas: [
      { area: "Verbal & Reading", items: ["Synonyms", "Sentence Completion", "Reading Comprehension"] },
      { area: "Quantitative & Math", items: ["Quantitative Reasoning", "Mathematics Achievement"] },
      { area: "Essay", items: ["Essay (채점 미반영, 지원 학교 참고용)"] },
    ],
    howWePrepare:
      "ISEE 출제 형식에 맞춰 레벨(Lower/Middle/Upper)별로 4개 영역 문제를 구성하고, 영역별 정답과 풀이를 함께 제공합니다. 레벨 선택과 세부 구성은 상담으로 안내해 드립니다.",
    steps: [
      "지원 학교가 요구하는 ISEE 레벨(Lower/Middle/Upper)을 먼저 확인합니다.",
      "무료 샘플로 레벨별 난이도가 학생 수준과 맞는지 확인합니다.",
      "Verbal·Quantitative 중 약한 영역을 먼저 집중 연습합니다.",
      "Reading Comprehension은 지문에서 근거를 찾는 연습을 반복합니다.",
      "시험 전 4개 영역을 실전 시간에 맞춰 통합 연습합니다.",
    ],
    faq: [
      { q: "Lower·Middle·Upper 중 어떤 레벨을 준비해야 하나요?", a: "지원하는 학년과 학교에 따라 레벨이 정해집니다. 학년을 알려주시면 적합한 레벨을 안내해 드립니다." },
      { q: "Essay도 채점되나요?", a: "Essay는 ISEE 자체 채점에는 포함되지 않고 지원 학교가 참고 자료로 받는 항목입니다. 답안 구조를 연습하는 용도로 제공합니다." },
    ],
    match: (p) => /ISEE/i.test(p.examOrCurriculum),
    booksTrack: "admissions",
  },
  {
    slug: "wida",
    name: "WIDA ACCESS Prep",
    ko: "WIDA 대비",
    intro:
      "WIDA ACCESS는 미국 공립학교의 영어 학습자(ELL) 영어능력 평가시험으로, Listening·Reading·Writing·Speaking 4개 영역을 학년군에 맞춰 평가합니다. Blossom Books는 학년별 출제 수준에 맞춘 4개 영역 문제와 모의고사 리스닝 음원을 함께 제공합니다.",
    forWhom: [
      "미국 공립학교 편입을 준비하거나 재학 중인 ELL 학생",
      "학년별 WIDA 출제 수준에 맞춰 4개 영역을 연습하고 싶은 학생",
      "Listening 음원으로 실전 감각을 미리 익히고 싶은 학생",
    ],
    areas: [
      { area: "Listening & Speaking", items: ["Listening Comprehension", "Oral Response"] },
      { area: "Reading & Writing", items: ["Reading Comprehension", "Writing Response"] },
    ],
    howWePrepare:
      "WIDA ACCESS 4개 영역을 학년 수준에 맞춰 구성하고, 모의고사 리스닝 음원(MP3)을 함께 제공합니다. 학년 선택은 상담으로 안내해 드립니다.",
    steps: [
      "현재 학년과 영어 학습 기간을 확인합니다.",
      "무료 샘플로 학년별 난이도가 맞는지 확인합니다.",
      "Listening 음원으로 실전과 동일한 환경에서 연습합니다.",
      "Writing·Speaking은 짧은 답변부터 구조를 갖춰 연습합니다.",
      "4개 영역을 고르게 접했는지 점검하고 약한 영역을 보충합니다.",
    ],
    faq: [
      { q: "학년별로 난이도가 다른가요?", a: "네, WIDA ACCESS는 학년군(Grade Cluster)별로 출제 수준이 다릅니다. 현재 학년을 알려주시면 맞는 구성으로 안내해 드립니다." },
      { q: "리스닝 음원은 어떻게 제공되나요?", a: "모의고사 리스닝 음원(MP3)을 함께 제공합니다." },
    ],
    match: (p) => /WIDA/i.test(p.examOrCurriculum),
    booksTrack: "admissions",
  },
  {
    slug: "sat",
    name: "SAT Prep",
    ko: "SAT 대비",
    intro:
      "SAT는 Reading & Writing과 Math 영역에서 사고력과 적용력을 평가합니다. Blossom Books는 현재 시험 구조에 맞춰 필요한 Skill과 문항 스타일을 독립 제작한 문제로 연습하도록 구성합니다.",
    forWhom: [
      "SAT를 준비하는 고등학생",
      "특정 영역(Reading & Writing 또는 Math)을 집중 보완하려는 학생",
    ],
    areas: [
      { area: "Reading & Writing", items: ["Information & Ideas", "Craft & Structure", "Expression of Ideas", "Standard English Conventions"] },
      { area: "Math", items: ["Algebra", "Advanced Math", "Problem-Solving & Data", "Geometry & Trigonometry"] },
    ],
    howWePrepare:
      "현재 시험의 출제 범위와 문항 스타일을 참고해 독립 제작한 실전 문제로 연습합니다. 공식 SAT 문제를 복제하지 않습니다. (SAT 상품의 해설은 영어 중심 + 한글 핵심 설명)",
    steps: [
      "목표 대학의 SAT 권장·평균 점수를 확인합니다.",
      "모의 진단으로 Reading & Writing / Math 중 우선순위 영역을 정합니다.",
      "영역별 문항 유형을 반복 연습하며 시간 배분 감각을 기릅니다.",
      "오답 해설로 개념 공백을 메우고, 같은 유형에서 반복 실수하지 않는지 확인합니다.",
      "시험 4~6주 전부터는 실전과 같은 타이머 환경에서 마무리 연습합니다.",
    ],
    faq: [
      { q: "실제 기출인가요?", a: "아니요. 시험이 평가하는 Skill과 유형을 참고해 독립적으로 제작한 연습 문제입니다." },
      { q: "Math만 따로 준비할 수 있나요?", a: "네. Reading & Writing과 Math를 따로 구매하실 수 있어, 필요한 영역만 집중적으로 준비하실 수 있습니다." },
    ],
    match: (p) => /SAT/i.test(p.examOrCurriculum),
    booksTrack: "certified-exam",
  },
  {
    slug: "ap",
    name: "AP Prep",
    ko: "AP 대비",
    intro:
      "AP는 대학 수준의 과목별 내용 지식과 자유응답형(FRQ) 사고력을 평가합니다. Blossom Books는 과목별 출제 범위와 유형을 반영한 심화 문제와 상세 해설을 제공합니다.",
    forWhom: [
      "AP 과목 시험을 준비하는 학생",
      "내용 지식과 함께 FRQ·자료 해석 유형을 연습하려는 학생",
    ],
    areas: [
      { area: "Content & Skills", items: ["Content Knowledge", "Data / Graph Analysis", "Free-Response Style", "Evidence-Based Reasoning"] },
    ],
    howWePrepare:
      "과목별 핵심 개념과 자료 해석·서술형(FRQ) 유형을 반영해 구성하며, 공식 AP 문항을 복제하지 않습니다. (AP 상품의 해설은 영어 중심 + 한글 핵심 설명)",
    steps: [
      "과목별 시험 범위와 FRQ 배점 비중을 먼저 확인합니다.",
      "개념 정리로 내용 지식의 공백을 채웁니다.",
      "객관식·자료 해석 문제로 개념 적용 연습을 반복합니다.",
      "FRQ(서술형) 문제로 채점 기준에 맞춰 답안을 구성하는 연습을 합니다.",
      "시험 전 실전 모의고사로 시간 배분과 전체 흐름을 점검합니다.",
    ],
    faq: [
      { q: "어떤 AP 과목이 있나요?", a: "Biology·Chemistry·Physics·Calculus·Statistics·US History·English Language·Economics 등이 있습니다. 교재 찾기에서 확인하세요." },
      { q: "FRQ는 어떻게 채점 기준을 맞추나요?", a: "채점 기준(Rubric)에 맞춘 모범 답안과 해설을 함께 제공해, 어떤 요소가 점수로 이어지는지 확인하며 연습할 수 있습니다." },
    ],
    match: (p) => p.track === "ap",
    booksTrack: "ap",
  },
  {
    slug: "toefl",
    name: "TOEFL iBT Prep",
    ko: "TOEFL iBT 대비",
    intro:
      "TOEFL iBT는 Reading·Listening·Speaking·Writing 네 영역에서 학술 상황의 영어 사용 능력을 평가합니다. Blossom Books는 네 영역을 고르게 연습하면서도, 특히 채점 기준이 명확한 Speaking·Writing 답안 구성 훈련에 집중합니다.",
    forWhom: [
      "유학을 목표로 TOEFL 점수가 필요한 학생·성인",
      "Reading·Listening은 안정적인데 Speaking·Writing 점수가 낮은 응시자",
      "목표 대학의 커트라인에 맞춰 단기간 점수를 끌어올리려는 응시자",
    ],
    areas: [
      { area: "Reading & Listening", items: ["Main Idea", "Detail", "Inference", "Connecting Content", "Note-Taking"] },
      { area: "Speaking & Writing", items: ["Independent Task", "Integrated Task", "Answer Structure", "Time Management"] },
    ],
    howWePrepare:
      "TOEFL iBT 출제 유형을 반영한 4개 영역 실전 문제를 제공하며, 모의고사 리스닝 음원(MP3)을 함께 제공합니다. Speaking·Writing은 채점 기준표와 모범 답안을 나란히 비교하며 답안 구조를 익히도록 구성합니다.",
    steps: [
      "목표 대학이 요구하는 영역별 최소 점수를 확인합니다.",
      "모의 진단으로 네 영역 중 가장 낮은 영역을 파악합니다.",
      "Reading·Listening은 유형 반복으로 먼저 기초 점수를 확보합니다.",
      "Speaking·Writing은 채점 기준표를 기준으로 답안 구조부터 연습합니다.",
      "시험 2~3주 전부터는 네 영역을 실전 시간에 맞춰 통합 연습합니다.",
    ],
    faq: [
      { q: "리스닝 음원은 어떻게 제공되나요?", a: "모의고사 리스닝 음원(MP3)을 함께 제공합니다. 실제 시험과 동일한 운영 시간이나 세부 규정은 ETS 공식 안내로 확인하시길 권합니다." },
      { q: "Speaking·Writing은 첨삭도 받을 수 있나요?", a: "채점 기준표와 모범 답안을 비교하며 스스로 점검하는 방식이며, 별도 첨삭이 필요하시면 상담으로 안내해 드립니다." },
    ],
    match: (p) => /TOEFL/i.test(p.examOrCurriculum),
    booksTrack: "certified-exam",
  },
  {
    slug: "ielts",
    name: "IELTS Prep",
    ko: "IELTS 대비",
    intro:
      "IELTS는 Listening·Reading·Writing·Speaking 네 영역을 통해 실생활과 학술 상황의 영어 능력을 평가합니다. Blossom Books는 아카데믹 모듈을 기준으로, 특히 밴드 점수가 정체되기 쉬운 Writing·Speaking의 답안 구조 훈련에 집중합니다.",
    forWhom: [
      "유학·이민을 목적으로 아카데믹 모듈을 준비하는 응시자",
      "밴드 6.0~6.5 구간에서 점수가 정체된 응시자",
      "Speaking에서 암기 티가 나서 감점되는 응시자",
    ],
    areas: [
      { area: "Listening & Reading", items: ["Main Idea", "Detail Matching", "Paraphrasing", "Map & Diagram"] },
      { area: "Writing & Speaking", items: ["Task Achievement", "Coherence & Cohesion", "Part 1–3 Structure", "Lexical Resource"] },
    ],
    howWePrepare:
      "IELTS 출제 유형을 반영한 4개 영역 실전 문제를 제공하며, 모의고사 리스닝 음원(MP3)을 함께 제공합니다. Writing은 채점 기준표를 기준으로 과제 응답의 완성도와 문단 연결을 점검하고, Speaking은 파트별 답변 구조와 표현 패턴을 연습합니다.",
    steps: [
      "목표 밴드 점수와 응시 목적(유학·이민 등)을 먼저 확인합니다.",
      "네 영역 중 밴드 점수를 가장 끌어내리는 영역을 진단합니다.",
      "Writing은 채점 기준표 기준으로 답안 구조와 문단 연결부터 훈련합니다.",
      "Speaking은 암기가 아닌 표현 패턴 응용 방식으로 연습합니다.",
      "시험 2주 전부터는 실전 시간 배분으로 전 영역을 점검합니다.",
    ],
    faq: [
      { q: "제너럴 모듈도 다루나요?", a: "현재 교재는 아카데믹 모듈을 기준으로 구성됩니다. 제너럴 모듈이 필요하시면 상담으로 별도 안내해 드립니다." },
      { q: "밴드 점수를 보장하나요?", a: "점수를 보장하지는 않습니다. 채점 기준에 맞춰 약점을 진단하고 반복 훈련하는 데 초점을 둡니다." },
    ],
    match: (p) => /IELTS/i.test(p.examOrCurriculum),
    booksTrack: "certified-exam",
  },
  {
    slug: "pte",
    name: "PTE Academic Prep",
    ko: "PTE 대비",
    intro:
      "PTE Academic은 컴퓨터로 응시하고 AI가 채점하는 시험으로, 정해진 발음·표현 패턴에 맞춰 답할수록 점수가 안정적으로 나옵니다. Blossom Books는 채점 기준에 맞춘 반복 훈련으로 감이 아닌 데이터 기반 대비를 돕습니다.",
    forWhom: [
      "해외 이주·취업을 위해 PTE 점수가 필요한 응시자",
      "학원 없이 독학으로 준비하되 채점 기준을 정확히 알고 싶은 응시자",
      "짧은 기간 안에 목표 점수를 맞춰야 하는 응시자",
    ],
    areas: [
      { area: "Speaking & Writing", items: ["Read Aloud", "Repeat Sentence", "Describe Image", "Essay"] },
      { area: "Reading & Listening", items: ["Fill in the Blanks", "Multiple Choice", "Summarize Spoken Text", "Dictation"] },
    ],
    howWePrepare:
      "AI 채점 기준을 반영해 유형별 채점 포인트를 항목별로 정리한 문제집을 제공합니다. 정답만이 아니라 감점 요인을 짚어주어, 스스로 답변을 녹음·점검하며 채점 기준에 맞춰 교정할 수 있도록 구성합니다.",
    steps: [
      "리딩·리스닝처럼 정답이 명확한 영역으로 시험 형식에 먼저 익숙해집니다.",
      "본인 답변을 녹음해 들어보며 스스로 감점 요인을 찾아봅니다.",
      "스피킹은 발음 교정보다 답변 구조와 속도 조절에 집중합니다.",
      "채점 기준표로 라이팅 에세이 구조를 점검하고 반복 훈련합니다.",
      "목표 점수까지 남은 기간에 맞춰 약점 영역 위주로 마무리 연습합니다.",
    ],
    faq: [
      { q: "AI 채점 기준을 어떻게 반영하나요?", a: "유형별로 채점 포인트를 항목화해 정리했습니다. 정확한 세부 채점 기준과 응시료는 시기에 따라 조정될 수 있어 공식 홈페이지 확인을 권합니다." },
      { q: "학원 없이 독학이 가능한가요?", a: "스스로 답변을 점검할 수 있는 학생에게는 충분히 가능합니다. 채점 기준 파악이 어려우시면 상담으로 학습 방향을 안내해 드립니다." },
    ],
    match: (p) => /PTE/i.test(p.examOrCurriculum),
    booksTrack: "certified-exam",
  },
  {
    slug: "oet",
    name: "OET Prep",
    ko: "OET 대비 (의료 영어)",
    intro:
      "OET는 간호사·의사 등 의료 전문직을 위한 영어시험으로, 임상 현장에서 쓰이는 표현과 상황 대응 능력을 평가합니다. Blossom Books는 직군별 채점 기준에 맞춰 임상 현장 표현을 반복 연습하도록 구성합니다.",
    forWhom: [
      "해외 간호사·의료진 취업을 준비하는 응시자",
      "일반 영어시험과 다른 의료 현장 표현에 익숙해지고 싶은 응시자",
      "Speaking·Writing 채점 기준(Rubric)에 맞춰 답안을 구성하고 싶은 응시자",
    ],
    areas: [
      { area: "Listening & Reading", items: ["Clinical Note-Taking", "Case Detail", "Text Function", "Expeditious Reading"] },
      { area: "Writing & Speaking", items: ["Referral Letter", "Clinical Role-Play", "Rubric Criteria", "Clinical Terminology"] },
    ],
    howWePrepare:
      "임상 현장에서 사용하는 표현과 시험 채점 기준을 반영해 실전 감각을 익힐 수 있도록 구성했습니다. 모의고사 리스닝 음원(MP3)과 국문 해설을 함께 제공합니다.",
    steps: [
      "지원 직군(간호·의료 등)에 맞는 채점 기준을 먼저 확인합니다.",
      "Listening·Reading으로 임상 상황의 표현과 용어에 익숙해집니다.",
      "Writing은 Referral Letter 형식과 채점 기준(Rubric)을 기준으로 연습합니다.",
      "Speaking은 실제 임상 상황을 가정한 역할극 형태로 반복 연습합니다.",
      "시험 전 전 영역을 실전 시간에 맞춰 점검합니다.",
    ],
    faq: [
      { q: "직군별로 문제가 다른가요?", a: "네. OET는 직군별 특화 문항이 포함되어, 지원 직군에 맞춘 구성으로 안내해 드립니다." },
      { q: "국문 해설이 포함되나요?", a: "네. 4개 영역 국문 해설을 함께 제공해, 의료 전문 용어와 표현을 한국어로도 확인하실 수 있습니다." },
    ],
    match: (p) => /OET/i.test(p.examOrCurriculum),
    booksTrack: "certified-exam",
  },
  {
    slug: "us-curriculum",
    name: "US School Curriculum Prep",
    ko: "미국 교과과정 (유치원~G12)",
    intro:
      "미국 교과과정은 주(state)·학군마다 세부 기준은 다르지만, Common Core를 기반으로 학년별 성취기준이 비교적 명확합니다. 유치원(K)부터 고등학교 12학년(G12)까지 영어·수학·과학·사회 전 과목을 다루며, Blossom Books는 학년이 아니라 현재 진도와 과목을 기준으로 개념서+문제집+해설집을 구성합니다.",
    forWhom: [
      "미국 교과과정 기반 학교에 재학 중인 학생(유치원~12학년)",
      "진도를 보충하거나 선행하려는 학생",
      "학기 중 특정 과목·단원만 집중 보강하고 싶은 학생",
    ],
    areas: [
      { area: "English Language Arts (K–12)", items: ["Phonics & Early Reading (K–2)", "Reading Comprehension", "Grammar", "Vocabulary", "Writing & Composition"] },
      { area: "Math (K–12)", items: ["Elementary Arithmetic (K–5)", "Pre-Algebra", "Algebra 1", "Algebra 2", "Geometry", "Precalculus", "Calculus"] },
      { area: "Science (K–12)", items: ["Elementary Science (K–5)", "Life Science", "Earth & Space Science", "Biology", "Chemistry", "Physics"] },
      { area: "Social Studies (K–12)", items: ["Elementary Social Studies (K–5)", "World History", "US History", "Geography", "Civics & Government", "Economics"] },
    ],
    howWePrepare:
      "학년이 아니라 현재 배우고 있는 과목과 단원, 수준을 확인한 뒤, 개념 설명과 단계별 문제, 해설집으로 구성합니다. 영어·수학은 바로 구매 가능한 기존 교재가 있고, 과학·사회 및 그 외 단원은 학년과 범위를 확인해 주문 제작으로 구성합니다.",
    steps: [
      "현재 재학 중인 학년과 과목, 진도를 확인합니다.",
      "무료 샘플로 난이도가 맞는지 확인합니다.",
      "부족한 단원 위주로 문제집 분량을 정합니다.",
      "해설집으로 오답을 복습합니다.",
      "학기별로 다음 단원을 이어서 준비합니다.",
    ],
    faq: [
      { q: "특정 학교 교과서와 똑같나요?", a: "특정 교과서를 복제하지 않고, 미국 교과과정의 일반적인 학년별 성취기준을 분석해 독립적으로 제작합니다." },
      { q: "과학·사회도 바로 구매 가능한 교재가 있나요?", a: "영어·수학은 바로 구매 가능한 기존 교재가 있습니다. 과학·사회는 학년과 단원을 확인한 뒤 주문 제작으로 구성해 드립니다." },
      { q: "AP도 여기서 준비하나요?", a: "AP는 별도 가이드(AP 시험 대비)에서 과목별로 더 자세히 안내합니다." },
    ],
    match: (p) => p.track === "us-curriculum",
    booksTrack: "us-curriculum",
    gradeSubjects: [
      { grade: "K", subjects: [
        { subject: "English", topics: ["Phonics", "Sight Words", "Early Reading"], detail: "알파벳 음가와 파닉스를 중심으로 소리와 글자를 연결하는 연습을 하고, 기초 사이트워드를 반복 노출을 통해 자연스럽게 습득합니다." },
        { subject: "Math", topics: ["Counting & Numbers", "Shapes", "Basic Addition"], detail: "1~20까지의 수 세기와 숫자 인식, 기본 도형 구분, 그림을 이용한 간단한 덧셈 개념을 다룹니다." },
        { subject: "Science", topics: ["Five Senses", "Weather", "Living vs. Non-Living"], detail: "오감을 활용한 관찰 활동과 날씨 변화, 생물과 무생물을 구분하는 기초 개념을 그림과 함께 익힙니다." },
        { subject: "Social Studies", topics: ["Community Helpers", "Family & Self"], detail: "가족과 자신에 대한 이해에서 출발해 소방관·의사 등 우리 동네 직업과 역할을 배웁니다." },
        { subject: "Art", topics: ["Colors & Shapes", "Drawing & Coloring"], detail: "기본 색상과 도형을 인지하고 자유롭게 그리고 색칠하며 소근육과 표현력을 기릅니다." },
        { subject: "Music", topics: ["Rhythm & Beat", "Singing & Listening"], detail: "간단한 박자를 손뼉이나 악기로 따라하고, 동요를 듣고 따라 부르며 음악에 대한 흥미를 키웁니다." },
        { subject: "Physical Education", topics: ["Basic Motor Skills", "Group Games"], detail: "달리기·뛰기·던지기 등 기초 운동 기능을 익히고, 간단한 단체 게임을 통해 규칙 따르기를 배웁니다." },
      ] },
      { grade: "G1", subjects: [
        { subject: "English", topics: ["Phonics", "Reading Fluency", "Sentence Writing"], detail: "파닉스 규칙을 확장해 짧은 문장을 유창하게 읽고, 간단한 문장을 스스로 쓰는 연습을 시작합니다." },
        { subject: "Math", topics: ["Addition & Subtraction", "Place Value", "Time & Money"], detail: "두 자리 수 범위의 덧셈·뺄셈과 자릿값 개념을 익히고, 시계 읽기와 동전 계산 등 실생활 수학을 다룹니다." },
        { subject: "Science", topics: ["Plants & Animals", "Seasons"], detail: "식물과 동물의 생김새·생활 방식을 관찰하고, 사계절의 변화와 그에 따른 자연 현상을 배웁니다." },
        { subject: "Social Studies", topics: ["Rules & Rights", "Map Basics"], detail: "학교와 가정에서의 규칙과 권리를 이해하고, 지도에서 방향과 위치를 읽는 기초 지도 기술을 배웁니다." },
        { subject: "Art", topics: ["Line & Pattern", "Color Mixing"], detail: "선과 패턴을 이용한 표현 활동을 하고, 기본 색을 섞어 새로운 색을 만드는 실험을 합니다." },
        { subject: "Music", topics: ["Rhythm Patterns", "Simple Instruments"], detail: "다양한 리듬 패턴을 몸과 악기로 표현하고, 트라이앵글·탬버린 등 간단한 타악기를 다뤄봅니다." },
        { subject: "Physical Education", topics: ["Coordination Games", "Teamwork Basics"], detail: "눈과 손, 발의 협응력을 기르는 게임을 하고, 짝 활동과 모둠 활동을 통해 협동심을 기릅니다." },
      ] },
      { grade: "G2", subjects: [
        { subject: "English", topics: ["Reading Comprehension", "Grammar Basics", "Writing Prompts"], detail: "짧은 글을 읽고 중심 내용과 세부 정보를 파악하며, 기본 품사와 문장부호를 활용해 글쓰기 주제에 답하는 연습을 합니다." },
        { subject: "Math", topics: ["2–3 Digit Addition/Subtraction", "Place Value", "Basic Fractions"], detail: "두세 자리 수 덧셈·뺄셈에서 받아올림·받아내림을 익히고, 반으로 나누기 등 기초 분수 개념을 배웁니다." },
        { subject: "Science", topics: ["Life Cycles", "Earth Materials"], detail: "곤충·동물의 생애 주기를 관찰하고, 암석·흙·물 등 지구를 이루는 물질의 특성을 탐구합니다." },
        { subject: "Social Studies", topics: ["Communities", "Geography Basics"], detail: "다양한 지역사회의 특징을 비교하고, 지도의 기호와 범례를 읽는 기초 지리 기술을 익힙니다." },
        { subject: "Art", topics: ["Texture & Collage", "Observational Drawing"], detail: "다양한 재료로 질감을 표현하는 콜라주 작업을 하고, 사물을 관찰해 그대로 그려보는 관찰화를 연습합니다." },
        { subject: "Music", topics: ["Reading Simple Notes", "Group Singing"], detail: "오선지 위 간단한 음표를 읽는 법을 배우고, 모둠으로 노래를 부르며 화음을 맞추는 연습을 합니다." },
        { subject: "Physical Education", topics: ["Ball Skills", "Fitness Basics"], detail: "던지기·받기·차기 등 공을 다루는 기본 기술을 연습하고, 유연성과 지구력을 기르는 체력 활동을 합니다." },
      ] },
      { grade: "G3", subjects: [
        { subject: "English", topics: ["Reading Comprehension", "Grammar", "Paragraph Writing"], detail: "더 긴 지문에서 주제와 세부 내용을 파악하고, 문법 규칙을 적용해 완결된 문단을 구성하는 글쓰기를 연습합니다." },
        { subject: "Math", topics: ["Multiplication & Division", "Fractions", "Area & Perimeter"], detail: "곱셈구구와 나눗셈의 기본 개념을 익히고, 분수의 크기 비교와 도형의 둘레·넓이 계산을 배웁니다." },
        { subject: "Science", topics: ["Life Science", "Physical Science Intro"], detail: "동식물의 서식지와 적응을 다루는 생명과학과, 힘과 운동의 기초 개념을 소개하는 물리과학을 함께 배웁니다." },
        { subject: "Social Studies", topics: ["Local History", "Map Skills"], detail: "우리 지역의 역사와 변화 과정을 알아보고, 위도·경도 등 지도 읽기 기술을 한 단계 심화합니다." },
        { subject: "Art", topics: ["Perspective Basics", "Mixed Media"], detail: "원근감을 표현하는 기초 기법을 익히고, 여러 재료를 혼합해 작품을 완성하는 믹스드 미디어 활동을 합니다." },
        { subject: "Music", topics: ["Note Reading", "Rhythm Composition"], detail: "악보 읽기 능력을 확장하고, 간단한 리듬 패턴을 직접 만들어보는 작곡 활동을 경험합니다." },
        { subject: "Physical Education", topics: ["Team Sports Intro", "Endurance Activities"], detail: "축구·농구 등 팀 스포츠의 기본 규칙을 배우고, 지구력을 기르는 달리기·순환 운동을 합니다." },
      ] },
      { grade: "G4", subjects: [
        { subject: "English", topics: ["Reading Comprehension", "Grammar", "Essay Writing"], detail: "복잡한 지문에서 추론과 요약을 연습하고, 문단을 연결해 하나의 에세이를 구성하는 글쓰기를 시작합니다." },
        { subject: "Math", topics: ["Fractions & Decimals", "Multi-Digit Multiplication", "Geometry Basics"], detail: "분수와 소수의 관계를 이해하고, 여러 자리 수 곱셈과 각·다각형 등 기초 도형 개념을 배웁니다." },
        { subject: "Science", topics: ["Energy & Forces", "Ecosystems"], detail: "에너지의 형태와 힘의 작용을 실험으로 탐구하고, 생태계 속 생물 간 상호작용을 배웁니다." },
        { subject: "Social Studies", topics: ["State History", "Government Basics"], detail: "거주 주(state)의 역사와 지리를 깊이 있게 배우고, 지방 정부의 구조와 역할을 소개받습니다." },
        { subject: "Art", topics: ["Design Elements", "Sculpture Basics"], detail: "선·형태·균형 등 디자인의 기본 요소를 배우고, 점토나 재활용품으로 입체 작품을 만드는 조소를 경험합니다." },
        { subject: "Music", topics: ["Instrument Families", "Ensemble Playing"], detail: "현악기·관악기·타악기 등 악기 종류를 배우고, 합주를 통해 다른 연주자와 박자를 맞추는 연습을 합니다." },
        { subject: "Physical Education", topics: ["Strategy Games", "Fitness Testing"], detail: "전략이 필요한 단체 게임을 하고, 표준화된 체력 측정을 통해 자신의 체력 수준을 점검합니다." },
      ] },
      { grade: "G5", subjects: [
        { subject: "English", topics: ["Reading Comprehension", "Grammar", "Narrative & Informative Writing"], detail: "다양한 장르의 글을 분석적으로 읽고, 이야기 글과 설명 글을 각각의 구조에 맞춰 작성하는 연습을 합니다." },
        { subject: "Math", topics: ["Fractions & Decimals", "Pre-Algebra Intro", "Volume"], detail: "분수·소수 연산을 능숙하게 다루고, 변수를 이용한 식 표현 등 대수의 기초 개념과 부피 계산을 배웁니다." },
        { subject: "Science", topics: ["Earth & Space", "Matter"], detail: "태양계와 지구의 자전·공전 등 지구과학 개념을 배우고, 물질의 상태 변화를 실험으로 관찰합니다." },
        { subject: "Social Studies", topics: ["US History Intro", "Geography"], detail: "미국 건국과 초기 역사를 소개받고, 대륙과 지형 등 세계 지리의 기초 개념을 배웁니다." },
        { subject: "Art", topics: ["Art History Intro", "Personal Expression Projects"], detail: "주요 미술 사조와 작가를 간단히 소개받고, 자신의 생각과 감정을 자유롭게 표현하는 개인 프로젝트를 진행합니다." },
        { subject: "Music", topics: ["Music Theory Basics", "Performance Prep"], detail: "음정·박자·조성 등 음악 이론의 기초를 배우고, 발표회나 공연을 준비하는 과정을 경험합니다." },
        { subject: "Physical Education", topics: ["Sports Rules & Strategy", "Health Habits"], detail: "다양한 스포츠의 규칙과 간단한 전략을 익히고, 건강한 생활 습관의 중요성을 배웁니다." },
      ] },
      { grade: "G6", subjects: [
        { subject: "English", topics: ["Grammar", "Vocabulary", "Writing"], detail: "중학교 수준의 문법 규칙과 어휘를 확장하고, 주장과 근거를 갖춘 글쓰기의 기초를 다집니다." },
        { subject: "Math", topics: ["Pre-Algebra", "Ratios & Proportions"], detail: "변수와 식을 다루는 대수 기초를 배우고, 비와 비율을 활용해 실생활 문제를 해결하는 연습을 합니다." },
        { subject: "Science", topics: ["Earth Science"], detail: "지각·대기·수권 등 지구를 이루는 시스템과 기상·지질 현상의 원리를 배웁니다." },
        { subject: "Social Studies", topics: ["World History (Ancient Civilizations)", "Geography"], detail: "메소포타미아·이집트 등 고대 문명의 발전 과정을 배우고, 세계 각지의 지리적 특징을 함께 다룹니다." },
        { subject: "World Language", topics: ["Beginning Vocabulary & Grammar"], detail: "스페인어·프랑스어 등 제2외국어의 기초 어휘와 문법을 배우며 인사·자기소개 등 실용 표현을 연습합니다." },
        { subject: "Computer Science", topics: ["Intro to Coding", "Digital Literacy"], detail: "블록 코딩 등으로 프로그래밍의 기본 논리를 익히고, 안전하고 책임 있게 디지털 기기를 사용하는 방법을 배웁니다." },
        { subject: "Art", topics: ["Design Projects", "Art Techniques"], detail: "주제가 있는 디자인 프로젝트를 진행하고, 소묘·채색 등 다양한 미술 기법을 심화 연습합니다." },
        { subject: "Health & PE", topics: ["Fitness & Nutrition", "Team Sports"], detail: "체력 관리와 영양의 기초 개념을 배우고, 다양한 팀 스포츠에 참여하며 규칙과 협동을 익힙니다." },
      ] },
      { grade: "G7", subjects: [
        { subject: "English", topics: ["Grammar", "Reading Comprehension", "Essay Writing"], detail: "복문 구조와 고급 문법을 배우고, 비문학 지문 분석과 근거 중심의 에세이 쓰기를 연습합니다." },
        { subject: "Math", topics: ["Pre-Algebra", "Algebra 1 Intro"], detail: "비례·기울기 등 대수 기초 개념을 심화하고, 일차방정식 등 Algebra 1의 입문 내용을 배웁니다." },
        { subject: "Science", topics: ["Life Science"], detail: "세포·유전·인체 시스템 등 생명과학의 핵심 개념을 실험과 함께 탐구합니다." },
        { subject: "Social Studies", topics: ["World History", "Civics Intro"], detail: "중세부터 근대까지 세계사의 흐름을 배우고, 시민으로서의 권리와 의무를 소개받습니다." },
        { subject: "World Language", topics: ["Intermediate Vocabulary & Conversation"], detail: "기초 어휘를 확장해 간단한 대화와 짧은 글을 이해하고 표현하는 중급 수준으로 나아갑니다." },
        { subject: "Computer Science", topics: ["Programming Basics", "Web Basics"], detail: "텍스트 기반 프로그래밍 언어의 기초 문법을 배우고, 웹 페이지 구조의 기본 개념을 익힙니다." },
        { subject: "Art", topics: ["Portfolio Projects"], detail: "여러 작품을 체계적으로 모아 자신만의 포트폴리오를 구성하는 프로젝트를 진행합니다." },
        { subject: "Health & PE", topics: ["Health Topics", "Fitness Goals"], detail: "청소년기 신체·정신 건강 주제를 다루고, 개인별 체력 목표를 설정하고 관리하는 법을 배웁니다." },
      ] },
      { grade: "G8", subjects: [
        { subject: "English", topics: ["Grammar", "Literature", "Writing"], detail: "고급 문법을 정리하고, 단편소설·시 등 문학 작품을 분석하며 비평적 글쓰기를 연습합니다." },
        { subject: "Math", topics: ["Algebra 1"], detail: "일차방정식·일차부등식·함수의 기초 등 Algebra 1 전 범위를 본격적으로 학습합니다." },
        { subject: "Science", topics: ["Physical Science"], detail: "물질의 성질과 화학 반응, 힘과 에너지 등 물리·화학의 기초 개념을 실험 중심으로 배웁니다." },
        { subject: "Social Studies", topics: ["US History"], detail: "미국의 독립과 헌법 제정 등 건국 초기부터의 역사를 체계적으로 배웁니다." },
        { subject: "World Language", topics: ["Reading & Writing Practice"], detail: "짧은 글을 읽고 이해하며, 배운 문법과 어휘를 활용해 직접 글을 써보는 연습을 합니다." },
        { subject: "Computer Science", topics: ["Programming Projects", "Intro to Data"], detail: "배운 프로그래밍 개념을 활용한 작은 프로젝트를 완성하고, 데이터를 정리·분석하는 기초 개념을 배웁니다." },
        { subject: "Art", topics: ["Advanced Techniques"], detail: "원근법·명암 등 더 정교한 미술 기법을 연습하며 완성도 높은 작품 제작을 목표로 합니다." },
        { subject: "Health & PE", topics: ["Wellness", "Team Sports"], detail: "스트레스 관리 등 전반적인 웰니스 개념을 배우고, 팀 스포츠를 통해 리더십과 협동을 기릅니다." },
      ] },
      { grade: "G9", subjects: [
        { subject: "English", topics: ["Literature", "Composition"], detail: "고등학교 수준의 소설·희곡 등을 분석하고, 주제에 따른 논리적인 작문을 본격적으로 연습합니다." },
        { subject: "Math", topics: ["Algebra 1", "Geometry"], detail: "학교에 따라 Algebra 1을 마무리하거나 Geometry로 진입하며, 증명과 도형의 성질을 배웁니다." },
        { subject: "Science", topics: ["Biology"], detail: "세포 구조, 유전, 진화, 생태계 등 생물학의 핵심 단원을 체계적으로 학습합니다." },
        { subject: "Social Studies", topics: ["World History"], detail: "근현대 세계사의 주요 사건과 흐름을 원인·결과 중심으로 깊이 있게 배웁니다." },
        { subject: "World Language", topics: ["Level 1–2 Continuation"], detail: "중학교에서 배운 외국어를 이어받아 더 복잡한 문법과 어휘, 짧은 작문으로 확장합니다." },
        { subject: "Computer Science", topics: ["Intro to CS / AP CS Principles (선택)"], detail: "컴퓨팅 사고력의 기초를 배우거나, 희망 시 AP Computer Science Principles를 선택해 심화 학습할 수 있습니다." },
        { subject: "Arts", topics: ["Visual or Performing Arts Elective"], detail: "미술·음악·연극 중 관심 분야를 선택해 꾸준히 포트폴리오나 공연 경험을 쌓아가는 선택 과목입니다." },
        { subject: "Health & PE", topics: ["Health", "Fitness"], detail: "건강 관련 지식을 배우고, 개인별 신체 활동 계획을 세우고 실천하는 체육 수업을 진행합니다." },
      ] },
      { grade: "G10", subjects: [
        { subject: "English", topics: ["Literature", "Composition"], detail: "세계문학과 미국문학을 비교 분석하고, 분석적 에세이와 연구 기반 글쓰기를 심화합니다." },
        { subject: "Math", topics: ["Geometry", "Algebra 2"], detail: "Geometry를 마무리하거나 Algebra 2로 진입해 이차함수·다항식 등 더 복잡한 대수 개념을 배웁니다." },
        { subject: "Science", topics: ["Chemistry"], detail: "원자 구조, 화학 결합, 몰 계산 등 화학의 핵심 개념을 실험과 함께 배웁니다." },
        { subject: "Social Studies", topics: ["US History"], detail: "식민지 시대부터 현대까지 미국 역사를 더 깊이 있는 사료 분석과 함께 학습합니다." },
        { subject: "World Language", topics: ["Level 2–3"], detail: "중급 수준의 문법과 어휘를 다지며, 더 긴 글을 읽고 쓰는 능력을 기릅니다." },
        { subject: "Computer Science", topics: ["AP Computer Science A (선택)"], detail: "선택 시 Java 기반 AP Computer Science A를 통해 객체지향 프로그래밍을 배울 수 있습니다." },
        { subject: "Arts", topics: ["Visual or Performing Arts Elective"], detail: "선택한 예술 분야에서 기술을 심화하고, 대회나 전시·공연 참여를 준비할 수 있습니다." },
        { subject: "Electives", topics: ["Psychology", "Personal Finance (선택)"], detail: "심리학 개론이나 개인 재무관리 등 실생활과 밀접한 선택 과목을 들을 수 있습니다." },
      ] },
      { grade: "G11", subjects: [
        { subject: "English", topics: ["American Literature", "Composition"], detail: "미국 문학사를 시대별로 살펴보고, 대학 작문 수준의 분석적·설득적 에세이를 작성합니다." },
        { subject: "Math", topics: ["Algebra 2", "Precalculus"], detail: "Algebra 2를 마무리하거나 Precalculus로 진입해 함수·삼각비 등 미적분 이전 단계의 개념을 배웁니다." },
        { subject: "Science", topics: ["Physics"], detail: "운동·힘·에너지·전자기 등 물리학의 핵심 원리를 수식과 실험을 통해 학습합니다." },
        { subject: "Social Studies", topics: ["US Government", "Economics"], detail: "미국 정부의 구조와 운영 원리를 배우고, 수요·공급 등 기초 경제 개념을 함께 학습합니다." },
        { subject: "World Language", topics: ["Level 3–4 / AP 선택"], detail: "고급 문법과 작문으로 확장하며, 희망 시 AP Language 과정을 선택할 수 있습니다." },
        { subject: "Computer Science", topics: ["AP CS A / AP CS Principles (선택)"], detail: "AP Computer Science A 또는 Principles 중 진로와 관심에 맞는 과정을 선택해 심화 학습할 수 있습니다." },
        { subject: "Arts", topics: ["Visual or Performing Arts Elective"], detail: "대입 포트폴리오나 공연 경력을 염두에 두고 예술 분야를 심화하는 시기입니다." },
        { subject: "Electives", topics: ["Psychology", "Personal Finance (선택)"], detail: "AP Psychology 등 선택 가능한 사회과학 과목과 실생활 재무 교육을 함께 고려할 수 있습니다." },
      ] },
      { grade: "G12", subjects: [
        { subject: "English", topics: ["World Literature", "AP English (선택)"], detail: "세계문학 작품을 폭넓게 다루고, 희망 시 AP English Literature/Language로 대학 수준의 분석과 작문을 준비합니다." },
        { subject: "Math", topics: ["Precalculus", "Calculus (AP 선택)"], detail: "Precalculus를 마무리하거나, 희망 시 AP Calculus AB/BC로 미적분을 본격적으로 배웁니다." },
        { subject: "Science", topics: ["AP Biology/Chemistry/Physics (선택)"], detail: "진로에 따라 AP Biology·Chemistry·Physics 중 하나 이상을 선택해 대학 수준의 과학을 미리 경험합니다." },
        { subject: "Social Studies", topics: ["Economics", "Government", "AP 선택 과목"], detail: "경제와 정부 과목을 마무리하고, AP US History·AP Government 등 선택 AP 과목으로 심화할 수 있습니다." },
        { subject: "World Language", topics: ["AP Language/Literature (선택)"], detail: "다년간 배운 외국어 실력을 바탕으로 희망 시 AP Language and Culture 과정에 도전할 수 있습니다." },
        { subject: "Computer Science", topics: ["AP CS A/Principles (선택)"], detail: "대학 전공과 연계해 AP Computer Science 과정을 마무리하거나 관련 프로젝트를 진행합니다." },
        { subject: "Arts", topics: ["Capstone/Portfolio Project (선택)"], detail: "그동안의 예술 활동을 정리한 캡스톤 작품이나 대입용 포트폴리오를 완성합니다." },
        { subject: "Electives", topics: ["Psychology", "Personal Finance", "Business (선택)"], detail: "AP Psychology, 개인 재무관리, 경영 기초 등 대학 진학이나 진로와 연결되는 선택 과목을 이수할 수 있습니다." },
      ] },
    ],
  },
  {
    slug: "uk",
    name: "UK Curriculum & Entrance Exam Prep",
    ko: "영국 교과과정 · 입학시험",
    intro:
      "영국 교과과정은 Key Stage(KS1–KS5)로 나뉘며, Year 6·Year 11(GCSE)·Year 13(A-level) 등 주요 전환 시점마다 평가 기준이 다릅니다. 사립학교 입학을 준비한다면 11+·ISEB·UKiset 같은 별도 입학시험도 함께 고려해야 합니다.",
    forWhom: [
      "영국 교과과정(또는 영국식 커리큘럼) 학교 재학생",
      "GCSE·A-level 과목을 준비하는 학생",
      "영국 사립학교 입학을 위해 11+·ISEB·UKiset을 준비하는 학생",
    ],
    areas: [
      { area: "교과과정", items: ["Year 1–11 English·Maths", "GCSE 전 과목", "A-level"] },
      { area: "입학시험", items: ["11+", "ISEB Common Pre-Test", "UKiset"] },
    ],
    howWePrepare:
      "Key Stage와 목표 시험(GCSE·A-level 또는 11+·ISEB·UKiset)을 먼저 확인합니다. 교과 복습이 목적인지 입학시험 대비가 목적인지에 따라 문제 구성과 난이도를 다르게 설계합니다.",
    steps: [
      "현재 Year(학년)와 목표(교과 복습 또는 입학시험)를 확인합니다.",
      "과목과 필요한 Key Stage 범위를 정합니다.",
      "주문 제작으로 맞춤 개념서·문제집을 구성합니다.",
      "해설집으로 복습하며 다음 단원을 이어갑니다.",
    ],
    faq: [
      { q: "바로 구매 가능한 기존 교재가 있나요?", a: "영국 교과과정은 현재 전량 주문 제작으로 제공됩니다. 학년과 과목, 목표 시험을 알려주시면 제작 가능 여부와 일정을 안내해 드립니다." },
      { q: "11+와 GCSE를 같이 준비할 수 있나요?", a: "목표 학년이 다르므로 각각 별도로 구성해 드립니다. 상담 시 자녀의 현재 학년을 알려주세요." },
    ],
    match: () => false,
  },
  {
    slug: "ca",
    name: "Canadian Curriculum Prep",
    ko: "캐나다 교과과정",
    intro:
      "캐나다는 주(province)마다 교육과정이 다르며, 특히 상급 수학 과목명이 주별로 다릅니다(예: 온타리오주의 Advanced Functions, Calculus & Vectors). Grade와 주(province)를 확인한 뒤 해당 커리큘럼 기준으로 구성합니다.",
    forWhom: [
      "캐나다 교과과정 학교 재학생",
      "주별 상급 수학 스트림을 준비하는 학생",
      "학기 중 특정 단원을 보강하려는 학생",
    ],
    areas: [
      { area: "교과과정", items: ["Grade 1–12 English", "Grade 1–12 Math"] },
      { area: "상급 수학 스트림", items: ["Advanced Functions", "Calculus & Vectors", "주별 Pre-Calculus 11/12"] },
    ],
    howWePrepare:
      "Grade와 거주 주(province)를 먼저 확인합니다. 주별로 교육과정과 상급 수학 과목명이 달라, 해당 주의 커리큘럼 기준에 맞춰 개념서와 문제집을 주문 제작으로 구성합니다.",
    steps: [
      "Grade와 거주 주(province)를 확인합니다.",
      "과목과 필요한 단원 범위를 정합니다.",
      "주문 제작으로 맞춤 교재를 구성합니다.",
      "해설집으로 복습합니다.",
    ],
    faq: [
      { q: "어느 주든 가능한가요?", a: "온타리오·BC 등 주요 주의 커리큘럼을 기준으로 제작 가능합니다. 거주 주를 알려주시면 가능 여부를 확인해 드립니다." },
    ],
    match: () => false,
  },
  {
    slug: "au",
    name: "Australian Curriculum Prep",
    ko: "호주 교과과정",
    intro:
      "호주 교육과정(ACARA 기준)은 Foundation부터 Year 12까지 이어지며, 수학은 Year 11–12에서 Methods·Specialist 등 상급 스트림으로 나뉩니다. Year와 주(State)별 세부 기준을 확인한 뒤 구성합니다.",
    forWhom: [
      "호주 교과과정 학교 재학생",
      "Methods·Specialist 등 상급 수학을 준비하는 학생",
      "학기 중 특정 단원을 보강하려는 학생",
    ],
    areas: [
      { area: "교과과정", items: ["Foundation–Year 12 English", "Foundation–Year 12 Maths"] },
      { area: "상급 수학 스트림", items: ["Mathematical Methods", "Specialist Mathematics"] },
    ],
    howWePrepare:
      "Year와 주(State), 과목을 확인한 뒤 호주 교육과정 기준 성취기준에 맞춰 개념서와 문제집을 주문 제작으로 구성합니다.",
    steps: [
      "Year와 주(State)를 확인합니다.",
      "과목과 필요한 단원을 정합니다.",
      "주문 제작으로 교재를 구성합니다.",
      "해설집으로 복습합니다.",
    ],
    faq: [
      { q: "주(State)마다 차이가 있나요?", a: "호주는 국가 교육과정(ACARA)을 기본으로 하되 주별 세부 운영에 차이가 있습니다. 재학 중인 주를 알려주시면 확인 후 안내해 드립니다." },
    ],
    match: () => false,
  },
  {
    slug: "ib",
    name: "IB Diploma Prep",
    ko: "IB 디플로마",
    intro:
      "IB(International Baccalaureate) Diploma는 과목마다 SL(Standard Level)과 HL(Higher Level)로 난이도가 나뉘고, 평가 방식도 과목별로 다릅니다. 과목·SL/HL·현재 진도를 확인한 뒤 필요한 Unit만 맞춤 구성합니다.",
    forWhom: [
      "IB Diploma Programme(DP) 재학생",
      "특정 과목만 집중 보강하려는 학생",
      "SL에서 HL로(또는 그 반대로) 전환을 고려하는 학생",
    ],
    areas: [
      { area: "Math", items: ["Math AA (Analysis & Approaches)", "Math AI (Applications & Interpretation)"] },
      { area: "Sciences", items: ["Biology", "Chemistry", "Physics"] },
      { area: "기타", items: ["Economics", "Business Management"] },
    ],
    howWePrepare:
      "과목·SL/HL 구분과 현재 진도를 확인한 뒤, 필요한 Unit 단위로 개념서와 문제집을 주문 제작으로 구성합니다. IA(내부평가)·EE(소논문)는 교재가 아닌 가이드 형태로 별도 안내합니다.",
    steps: [
      "과목과 SL/HL 수준을 확인합니다.",
      "현재 진도(Unit)를 확인합니다.",
      "주문 제작으로 Unit 단위 교재를 구성합니다.",
      "해설집으로 복습하며 다음 Unit을 이어갑니다.",
    ],
    faq: [
      { q: "IA·EE도 도와주나요?", a: "IA(내부평가)·EE(소논문)는 문제집 형태가 아니라 별도 가이드로 안내해 드립니다. 상담 시 필요한 지원 범위를 말씀해 주세요." },
      { q: "SL과 HL 중 뭘 선택해야 하나요?", a: "현재 성적과 목표 대학 요건에 따라 달라집니다. 상담을 통해 안내해 드립니다." },
    ],
    match: () => false,
  },
  {
    slug: "certified-exam",
    name: "Certified & Professional English Exam Prep",
    ko: "공인 영어 시험 · 전문시험",
    intro:
      "OET·MET·TOEFL Junior·TOEIC Bridge·SPA·TEPS Speaking 등 직군별·목적별 공인 영어시험을 대비합니다. 시험마다 평가 영역과 채점 기준이 달라, 응시 시험과 목표 점수를 확인한 뒤 맞춤 구성합니다.",
    forWhom: [
      "간호사 등 의료 전문직으로 OET를 준비하는 응시자",
      "이민·정착 목적으로 MET 등 공인시험을 준비하는 응시자",
      "학교·기관에서 요구하는 공인시험 점수가 필요한 학생",
    ],
    areas: [
      { area: "의료 전문직", items: ["OET (Nursing 등)"] },
      { area: "이민·정착", items: ["MET (Michigan English Test)"] },
      { area: "주니어·학생용", items: ["TOEFL Junior", "TOEIC Bridge"] },
      { area: "기타 전문·사내 시험", items: ["SPA", "TEPS Speaking"] },
    ],
    howWePrepare:
      "응시 시험과 목표 점수(또는 등급)를 확인한 뒤, 해당 시험의 영역별 문제와 실전 모의 유형으로 구성합니다. 직군별 시험(OET 등)은 실제 업무 상황에 맞춘 지문과 상황극 중심으로 제작합니다.",
    steps: [
      "응시 예정 시험과 목표 점수를 확인합니다.",
      "무료 샘플로 난이도를 확인합니다.",
      "약한 영역 위주로 반복 연습합니다.",
      "실전처럼 전 영역을 모의로 풀어봅니다.",
    ],
    faq: [
      { q: "SAT·TOEFL·IELTS도 여기서 준비하나요?", a: "SAT·TOEFL·IELTS는 각각 별도 가이드에서 더 자세히 안내합니다. 이 페이지는 OET·MET·TOEFL Junior 등 그 외 공인·전문시험을 다룹니다." },
      { q: "CELBAN·PTE도 준비 가능한가요?", a: "네, 목록에 없는 공인시험도 상담을 통해 준비 가능 여부를 확인해 드립니다." },
    ],
    match: (p) => p.track === "certified-exam",
    booksTrack: "certified-exam",
  },
];
