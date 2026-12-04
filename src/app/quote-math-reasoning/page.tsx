import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { volumeOptions, formatKRW } from "@/data/pricing";
import { products } from "@/data/products";
import SamplePreviewButton from "@/components/books/SamplePreviewButton";
import TrustStrip from "@/components/common/TrustStrip";

// 사고력 수학학원 전용으로 카카오톡 상담에서 직접 전달하는 비공개
// 구성·가격표입니다. 홈/헤더/푸터/사이트맵/다른 /quote-* 페이지 어디와도
// 연결하지 않으며, 검색 노출도 막아둡니다(아래 robots 설정). 가격은 사이트
// 공통 분량별 단가(volumeOptions)를 그대로 사용합니다.
export const metadata = {
  title: "사고력 수학학원 전용 구성·가격 안내",
  description: "카카오톡 상담에서 안내하는 사고력 수학학원 전용 사고력 수학 레벨테스트 구성표입니다.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://blossombooks.org/quote-math-reasoning/" },
  openGraph: {
    title: "Blossom Books 사고력 수학학원 전용 구성 안내",
    description: "카카오톡 상담에서 안내하는 사고력 수학학원 전용 사고력 수학 레벨테스트 구성표입니다.",
    url: "https://blossombooks.org/quote-math-reasoning/",
    images: ["https://blossombooks.org/quote-math-reasoning/opengraph-image"],
  },
};

const cellCls = "border border-ivory-300 px-4 py-3 text-[13.5px]";
const headCellCls =
  "border border-ivory-300 bg-ivory-200/70 px-4 py-3 text-left font-label text-[11px] uppercase tracking-[0.08em] text-navy-800/70";

const product = products.find((p) => p.id === "math-reasoning-level-test")!;

// 사고력 수학 연산 드릴북 — 본교재와 별도 판매하는 보조 상품입니다.
const mathReasoningDrillVolumes = [
  { label: "100P", priceKRW: 120000 },
  { label: "200P", priceKRW: 190000 },
];

export default function QuoteMathReasoningPage() {
  return (
    <div className="mx-auto max-w-[880px] px-5 py-14 lg:px-8 lg:py-20">
      {/* 0. 유틸 바 */}
      <span className="inline-flex items-center rounded-full border border-ivory-300 bg-ivory-200/50 px-3 py-1 font-label text-[10.5px] uppercase tracking-[0.1em] text-charcoal-600/80">
        카톡 상담용 구성표 · 홈 메뉴에 없음 · 사고력 수학학원 전용
      </span>

      {/* 1. H1 + 한 줄 */}
      <h1 className="mt-5 font-display text-[30px] font-semibold text-navy-950 sm:text-[34px]">
        사고력 수학학원 전용 — 사고력 수학 레벨테스트 구성·가격 안내
      </h1>
      <p className="mt-3 max-w-[720px] text-[14.5px] leading-relaxed text-charcoal-600">
        {product.descriptionKo}
      </p>
      <p className="mt-2 text-[12.5px] text-charcoal-600/80">
        평가 영역: {product.units.join(" · ")} · 대상: {product.gradeRange}
      </p>

      {/* 2. 가격표 */}
      <section className="mt-10">
        <h2 className="font-display text-[18px] font-semibold text-navy-950">분량·가격</h2>
        <p className="mt-1.5 text-[12.5px] text-charcoal-600">60P / 100P / 200P / 300P 중 선택하실 수 있습니다.</p>
        <div className="mt-4">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className={headCellCls}>구성</th>
                <th className={headCellCls}>가격</th>
              </tr>
            </thead>
            <tbody>
              {volumeOptions.map((v) => (
                <tr key={v.pages}>
                  <td className={cellCls}>{v.label} 문제집 + 해설집</td>
                  <td className={cellCls}>{formatKRW(v.priceKRW)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2.5 text-[12px] leading-relaxed text-charcoal-600/80">
          단순 계산이 아닌 규칙 찾기·도형/공간 감각·수 감각 중심 사고력 문제로 구성되며, 정답과 한글
          상세 해설이 포함됩니다.
        </p>
        <TrustStrip />
      </section>

      {/* 2.5. 사고력 수학 연산 드릴북 — 본 교재와 별도 판매하는 보조 상품 */}
      <section className="mt-12">
        <h2 className="font-display text-[18px] font-semibold text-navy-950">사고력 수학 연산 드릴북</h2>
        <p className="mt-1.5 max-w-[640px] text-[12.5px] leading-relaxed text-charcoal-600">
          본 교재(사고력 수학)와 별도로 구매하실 수 있는 기초 연산 반복 연습용 드릴북입니다. 학년·단계에
          맞춰 난이도를 조정할 수 있습니다.
        </p>
        <div className="mt-4 max-w-[560px]">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className={headCellCls}>구성</th>
                <th className={headCellCls}>가격</th>
              </tr>
            </thead>
            <tbody>
              {mathReasoningDrillVolumes.map((v) => (
                <tr key={v.label}>
                  <td className={cellCls}>{v.label} 연산 드릴북 + 해설집</td>
                  <td className={cellCls}>{formatKRW(v.priceKRW)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2.5 text-[12px] leading-relaxed text-charcoal-600/80">
          정답과 함께 한글 상세 해설이 포함됩니다.
        </p>
      </section>

      {/* 3. 실제 샘플 미리보기 */}
      <section className="mt-12">
        <h2 className="font-display text-[18px] font-semibold text-navy-950">실제 샘플 문제집 미리보기</h2>
        <p className="mt-1.5 max-w-[640px] text-[12.5px] leading-relaxed text-charcoal-600">
          실제 교재에서 발췌한 샘플 페이지입니다. 표지가 아니라 문제로 직접 확인하세요.
        </p>
        <div className="mt-5 max-w-sm border border-ivory-300 bg-white p-5">
          <p className="font-label text-[10.5px] uppercase tracking-[0.12em] text-brass-500">{product.gradeRange}</p>
          <p className="mt-1.5 font-display text-[16px] font-semibold text-navy-950">{product.titleKo}</p>
          <div className="mt-4">
            <SamplePreviewButton product={product} />
          </div>
        </div>
      </section>

      {/* 4. 안내 */}
      <p className="mt-10 max-w-[680px] text-[12.5px] leading-relaxed text-charcoal-600/80">
        학생 수·연령 구성이나 반 배정 기준에 맞춰 난이도·분량을 조정해드릴 수 있습니다. 필요한 구성을
        카카오톡으로 편하게 문의해 주세요.
      </p>

      {/* 5. CTA */}
      <div className="mt-10 border-t border-ivory-300 pt-10 text-center">
        <a
          href={siteConfig.kakaoChannelUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-noble inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 text-[14px] font-medium text-ivory-100 transition-colors hover:bg-navy-800"
        >
          <MessageCircle size={16} />
          카카오톡으로 문의하기
        </a>
      </div>
    </div>
  );
}
