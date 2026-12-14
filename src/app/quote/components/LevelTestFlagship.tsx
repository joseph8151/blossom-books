import Link from "next/link";
import { MessageCircle, Eye } from "lucide-react";
import { siteConfig } from "@/data/site";
import { products } from "@/data/products";
import SamplePreviewButton from "@/components/books/SamplePreviewButton";
import { flexibleVolumes, formatKRW } from "../data";
import TrustStrip from "@/components/common/TrustStrip";

const trustPoints = ["학원별 유형 대응", "영어·국어·수학 선택", "구매 전 Sample 확인", "맞춤 유형 제작 가능"];

// 페이지 수는 "문제량"입니다. 난이도(Standard/Advanced)와는 별개의 축이므로
// 20/40/60/100/200/300P는 각각 Standard·Advanced를 선택할 수 있다는 점만 짧게
// 표시합니다. 20P·40P는 공용 단가표(flexibleVolumes)에는 없는 이 페이지 전용
// 소분량입니다. 40P는 다른 분량과 동일한 가격 공식(90,000 + 1,000 × 페이지)을
// 따르지만, 20P는 "퀵 에디션" 프로모션가(₩90,000, pricing.ts의
// quickVersionOptions와 동일)로 공식보다 낮게 책정했습니다.
const volumeMeta: Record<number, { desc: string; hasLevels?: boolean }> = {
  20: { desc: "가장 짧고 빠른 맛보기 점검", hasLevels: true },
  40: { desc: "가장 짧고 빠른 핵심 점검", hasLevels: true },
  60: { desc: "초단기 핵심 점검", hasLevels: true },
  100: { desc: "빠른 핵심 점검", hasLevels: true },
  200: { desc: "가장 충분한 문제량", hasLevels: true },
  300: { desc: "같은 범위를 반복하는 구성", hasLevels: true },
};

const volumeTiles: { pages: number; label: string; priceKRW: number }[] = [
  { pages: 20, label: "20P", priceKRW: 90000 },
  { pages: 40, label: "40P", priceKRW: 130000 },
  ...flexibleVolumes.map((v) => ({
    pages: v.pages,
    label: v.label,
    priceKRW: v.priceKRW,
  })),
];

const subjects = [
  {
    title: "어학원 레테",
    subtitle: "English Level Test",
    areas: ["Reading", "Vocabulary", "Grammar", "Writing", "Comprehension"],
    desc: "학생의 학년과 시험 유형에 맞춰 영어 레벨테스트 대비 문제를 구성합니다.",
    note: "학원별 맞춤 레테 대비 단어장도 별도 판매합니다(100P/200P).",
    cta: "영어 레벨테스트 상담",
  },
  {
    title: "국어학원 레테",
    subtitle: "Korean Level Test",
    areas: ["독해", "어휘", "문해력", "추론", "서술형"],
    desc: "학년과 시험 목적에 따라 국어 문해력 중심으로 구성합니다.",
    note: "학원별 맞춤 맞춤법·받아쓰기 드릴(7세 후반~초5·6)도 별도 판매합니다(100P/200P).",
    cta: "국어 레벨테스트 상담",
    productId: "korean-literacy-level-test",
  },
  {
    title: "수학 학원 레테",
    subtitle: "Math Level Test",
    areas: ["연산", "문제 해결", "사고력", "응용", "학년별 수학"],
    desc: "학원 및 학교 시험 수준에 맞춰 사고력과 학년별 수학을 구성합니다.",
    note: "학원별 맞춤 연산 드릴북(7세~중1)도 별도 판매합니다(100P/200P).",
    cta: "수학 레벨테스트 상담",
    productId: "math-reasoning-level-test",
  },
];

// 과목별 단어장·드릴북(보조 상품) — 영어/국어/수학 모두 동일한 분량·가격
// 구조(100P/200P)를 사용합니다. 다른 quote 페이지의 단어장/드릴북과
// 동일한 가격표입니다.
const addonVolumes = [
  { label: "100P", priceKRW: 120000 },
  { label: "200P", priceKRW: 190000 },
];

const addonProducts = [
  { subject: "영어", title: "레테 대비 단어장" },
  { subject: "국어", title: "맞춤법·받아쓰기 드릴" },
  { subject: "수학", title: "연산 드릴북" },
];

const beforeChat = ["지원 학원 또는 학교", "학생 학년", "필요 과목", "시험 예정일"];

function KakaoButton({ label }: { label: string }) {
  return (
    <a
      href={siteConfig.kakaoChannelUrl}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-[50px] items-center justify-center gap-2 bg-navy-900 px-7 text-[14px] font-medium text-ivory-100 transition-colors hover:bg-navy-800 btn-noble"
    >
      <MessageCircle size={16} />
      {label}
    </a>
  );
}

export default function LevelTestFlagship() {
  return (
    <section className="border-b border-ivory-300 bg-ivory-100 py-20 sm:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        {/* 2. 섹션 상단 */}
        <div className="mx-auto max-w-[720px] text-center">
          <p className="font-label text-[11px] uppercase tracking-[0.2em] text-brass-500">Most Requested</p>
          <h2 className="mt-4 font-display text-[30px] font-semibold leading-tight text-navy-950 sm:text-[36px]">
            학원 레벨테스트
          </h2>
          <p className="mt-5 text-[14.5px] leading-[1.9] text-charcoal-600">
            학원마다 유형이 다릅니다. 학원명에 맞춰 구매해도 되고, 일반 레벨테스트(레테 전용)로 문의하셔도
            됩니다.
          </p>
        </div>

        {/* 3. 핵심 신뢰 포인트 */}
        <div className="mx-auto mt-10 grid max-w-[780px] grid-cols-2 gap-4 sm:mt-12 sm:grid-cols-4">
          {trustPoints.map((t) => (
            <div key={t} className="border-t-2 border-navy-900/70 pt-3 text-center">
              <p className="text-[12.5px] font-medium leading-snug text-navy-950">{t}</p>
            </div>
          ))}
        </div>

        {/* 4~6. 영어/국어/수학 대표 카드 */}
        <div className="mt-14 grid gap-6 sm:mt-16 lg:grid-cols-3">
          {subjects.map((s) => (
            <div key={s.title} className="flex flex-col border border-ivory-300 bg-white p-7 sm:p-8">
              <p className="font-display text-[22px] font-semibold text-navy-950">{s.title}</p>
              <p className="mt-1 text-[13px] text-charcoal-600/70">{s.subtitle}</p>
              <p className="mt-3 text-[12.5px] leading-relaxed text-charcoal-600">{s.areas.join(" · ")}</p>
              <div className="mt-4 flex-1">
                <p className="text-[13.5px] leading-relaxed text-charcoal-700">{s.desc}</p>
                {s.note && (
                  <p className="mt-2.5 border-t border-ivory-300 pt-2.5 text-[12px] leading-relaxed text-brass-600">
                    {s.note}
                  </p>
                )}
              </div>

              {s.productId && (
                <div className="mt-4">
                  <SamplePreviewButton product={products.find((p) => p.id === s.productId)!} />
                </div>
              )}

              <a
                href={siteConfig.kakaoChannelUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex min-h-[50px] items-center justify-center gap-2 border border-navy-900 px-6 text-[13.5px] font-medium text-navy-900 transition-colors hover:bg-navy-900 hover:text-ivory-100"
              >
                <MessageCircle size={15} />
                {s.cta}
              </a>
            </div>
          ))}
        </div>

        {/* 4-1. 구성·가격 — 페이지 수 4단(문제량). 난이도(Standard/Advanced)는 별도 축입니다 */}
        <div className="mt-10 sm:mt-12">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {volumeTiles.map((v) => {
              const meta = volumeMeta[v.pages];
              return (
                <div key={v.pages} className="border border-ivory-300 bg-white p-5 text-center sm:p-6">
                  <p className="font-display text-[19px] font-semibold text-navy-950">{v.label}</p>
                  <p className="mt-2 text-[16px] font-semibold text-navy-950">{formatKRW(v.priceKRW)}</p>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-charcoal-600">{meta.desc}</p>
                  {meta.hasLevels && (
                    <p className="mt-2 font-label text-[9.5px] uppercase tracking-[0.1em] text-brass-500">
                      Standard / Advanced 선택 가능
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <p className="mx-auto mt-4 max-w-[560px] text-center text-[12px] leading-relaxed text-charcoal-600/70">
            페이지 수는 학습량의 차이입니다. 실제 난이도는 학생의 학년, 현재 수준, 시험 유형에 맞춰
            구성됩니다.
          </p>
          <p className="mt-2 text-center text-[12px] leading-relaxed text-charcoal-600/70">
            학원마다 시험 유형이 달라, 같은 분량이라도 학원에 맞춰 교재 구성이 달라집니다.
          </p>
          <TrustStrip />
        </div>

        {/* 6-1. 과목별 단어장·드릴북 — 본 교재와 별도 판매하는 보조 상품 */}
        <div className="mt-12 sm:mt-14">
          <h3 className="text-center font-display text-[20px] font-semibold text-navy-950 sm:text-[22px]">
            과목별 단어장·드릴북 (보조 상품)
          </h3>
          <p className="mx-auto mt-3 max-w-[640px] text-center text-[12.5px] leading-relaxed text-charcoal-600">
            본 교재와 별도로 구매하실 수 있는 어휘·드릴 전용 보조 상품입니다. 영어·국어·수학 모두 동일한
            분량·가격 구조를 적용합니다.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {addonProducts.map((p) => (
              <div key={p.subject} className="border border-ivory-300 bg-white p-5">
                <p className="font-label text-[10px] uppercase tracking-[0.1em] text-brass-500">{p.subject}</p>
                <p className="mt-1 font-display text-[16px] font-semibold text-navy-950">{p.title}</p>
                <table className="mt-3 w-full border-collapse">
                  <tbody>
                    {addonVolumes.map((v) => (
                      <tr key={v.label}>
                        <td className="border border-ivory-300 px-3 py-2 text-[12.5px]">{v.label}</td>
                        <td className="border border-ivory-300 px-3 py-2 text-[12.5px]">{formatKRW(v.priceKRW)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-4 max-w-[560px] text-center text-[12px] leading-relaxed text-charcoal-600/70">
            정답과 함께 한글 상세 해설이 포함됩니다.
          </p>
        </div>

        {/* 7. 학원별 맞춤 */}
        <div className="mt-14 border border-ivory-300 bg-ivory-200/40 p-8 sm:mt-16 sm:p-10">
          <div className="mx-auto max-w-[640px] text-center">
            <h3 className="font-display text-[22px] font-semibold leading-snug text-navy-950 sm:text-[25px]">
              학원마다 시험이 다르기 때문에
              <br className="hidden sm:block" /> 문제집도 같을 필요는 없습니다.
            </h3>
            <p className="mt-4 text-[14px] leading-[1.9] text-charcoal-600">
              같은 영어 레벨테스트라도 학원에 따라 Reading 비중이 크거나, Vocabulary·Grammar·Writing이 포함될
              수 있습니다. 지원 학원 또는 학교가 확인되는 경우 해당 시험 유형을 기준으로 구성하고, 유형이
              명확하지 않은 경우에는 일반 레벨테스트 대비 구성으로 제작합니다.
            </p>
            <p className="mt-5 border-t border-navy-800/15 pt-5 text-[13.5px] font-medium text-navy-900">
              지원 학원명 또는 학교명을 알려주시면 가능한 범위에서 시험 유형을 기준으로 안내합니다.
            </p>
            <div className="mt-6">
              <KakaoButton label="지원 학원 기준으로 상담하기" />
            </div>
          </div>
        </div>

        {/* 8. 유형만 따로 구매 */}
        <div className="mt-8 border-2 border-navy-900/70 bg-white p-8 sm:p-10">
          <div className="mx-auto max-w-[640px] text-center">
            <h3 className="font-display text-[20px] font-semibold text-navy-950 sm:text-[22px]">
              전체 문제집이 필요하지 않으신가요?
            </h3>
            <p className="mt-4 text-[13.5px] leading-[1.9] text-charcoal-600">
              Interview · Writing · Reading · Vocabulary · Grammar · Math 중 특정 영역만 필요하거나 Reading +
              Writing, Vocabulary + Grammar처럼 두 영역을 섞어서 구성할 수 있습니다. 이 경우 기본 페이지
              가격이 아닌 맞춤 견적으로 안내합니다.
            </p>
            <div className="mt-6">
              <KakaoButton label="맞춤 구성 견적받기" />
            </div>
          </div>
        </div>

        {/* 9. 과목 조합 주문 */}
        <div className="mx-auto mt-14 max-w-[640px] text-center sm:mt-16">
          <h3 className="font-display text-[20px] font-semibold text-navy-950 sm:text-[22px]">
            영어 + 국어 + 수학, 필요한 과목만 조합하세요.
          </h3>
          <p className="mt-4 text-[13.5px] leading-[1.9] text-charcoal-600">
            세 과목을 모두 구매할 필요는 없습니다. 영어 + 수학 · 영어 + 국어 · 국어 + 수학 · 영어 + 국어 +
            수학 등 필요한 과목만 선택할 수 있습니다. 최종 합계와 페이지 구성은 상담에서 맞춰 안내합니다.
          </p>
        </div>

        {/* 10. Sample 강조 */}
        <div className="mx-auto mt-14 flex max-w-[640px] flex-col items-center border border-ivory-300 bg-ivory-200/30 p-8 text-center sm:mt-16">
          <Eye size={20} className="text-navy-800/50" strokeWidth={1.6} />
          <p className="mt-3 font-label text-[11px] uppercase tracking-[0.14em] text-brass-500">
            Before Purchase
          </p>
          <p className="mt-2 text-[15px] font-medium text-navy-950">구매 전 Sample을 확인할 수 있습니다.</p>
          <p className="mt-3 text-[13px] leading-relaxed text-charcoal-600">
            시험과 학년, 학생 수준에 따라 실제 구성은 달라질 수 있으므로 구매 전에 Sample을 확인한 뒤 진행할
            수 있도록 안내합니다.
          </p>
          <Link
            href="/books"
            className="mt-5 inline-flex min-h-[50px] items-center justify-center gap-2 border border-navy-900/30 px-6 text-[13.5px] font-medium text-navy-900 transition-colors hover:border-navy-900"
          >
            Sample 요청하기
          </Link>
        </div>

        {/* 12. 레벨테스트 전용 CTA */}
        <div className="mx-auto mt-16 max-w-[560px] text-center sm:mt-20">
          <h3 className="font-display text-[22px] font-semibold text-navy-950 sm:text-[25px]">
            어떤 구성이 맞는지 모르셔도 됩니다.
          </h3>
          <p className="mt-4 text-[13.5px] leading-relaxed text-charcoal-600">
            아래 네 가지만 알려주시면 구성 상담이 훨씬 빨라집니다.
          </p>
          <ul className="mx-auto mt-5 grid max-w-[380px] grid-cols-2 gap-x-4 gap-y-2 text-left text-[12.5px] text-charcoal-600">
            {beforeChat.map((item) => (
              <li key={item}>· {item}</li>
            ))}
          </ul>
          <div className="mt-7">
            <KakaoButton label="레벨테스트 구성 상담하기" />
          </div>
        </div>
      </div>
    </section>
  );
}
