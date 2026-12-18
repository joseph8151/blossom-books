import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { mapComboVolumes, formatKRW } from "@/data/pricing";
import MapSection from "@/app/quote-international-school/components/MapSection";
import TrustStrip from "@/components/common/TrustStrip";

// MAP Growth 전용으로 카카오톡 상담에서 직접 전달하는 비공개 구성·가격표
// 페이지입니다. 기존에는 /quote-international-school 안에 다른 입학시험과
// 함께 묶여 있었는데, MAP만 따로 전달할 수 있도록 분리했습니다. 과목별
// 단일 구매(영어 또는 수학, 60/100/200/300P)는 기존 MapSection 컴포넌트를
// 그대로 재사용하고, 영어+수학을 함께 구매하는 콤보(100/200/300P)를 이
// 페이지에 새로 추가했습니다. 홈/헤더/푸터/사이트맵/다른 /quote-* 페이지
// 어디와도 연결하지 않으며, 검색 노출도 막아둡니다(아래 robots 설정).
export const metadata = {
  title: "MAP Growth 구성·가격 안내",
  description: "카카오톡 상담에서 안내하는 MAP Growth 대비 구성·가격표입니다. 영어·수학 개별 구매와 콤보 구매를 모두 확인할 수 있습니다.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://blossombooks.org/quote-map/" },
  openGraph: {
    title: "Blossom Books MAP Growth 구성 안내",
    description: "카카오톡 상담에서 안내하는 MAP Growth 대비 구성·가격표입니다. 영어·수학 개별 구매와 콤보 구매를 모두 확인할 수 있습니다.",
    url: "https://blossombooks.org/quote-map/",
    images: ["https://blossombooks.org/quote-map/opengraph-image"],
  },
};

const cellCls = "border border-ivory-300 px-4 py-3 text-[13.5px]";
const headCellCls =
  "border border-ivory-300 bg-ivory-200/70 px-4 py-3 text-left font-label text-[11px] uppercase tracking-[0.08em] text-navy-800/70";

export default function QuoteMapPage() {
  return (
    <div>
      {/* 0~1. 유틸 바 + H1 */}
      <section className="border-b border-ivory-300 bg-ivory-100 pb-10 pt-14 sm:pt-20">
        <div className="mx-auto max-w-[680px] px-5 sm:px-8">
          <span className="inline-flex items-center rounded-full border border-ivory-300 bg-ivory-200/50 px-3 py-1 font-label text-[10.5px] uppercase tracking-[0.1em] text-charcoal-600/80">
            카톡 상담용 구성표 · 홈 메뉴에 없음 · MAP Growth 전용
          </span>
          <h1 className="mt-5 font-display text-[28px] font-semibold text-navy-950 sm:text-[32px]">
            MAP Growth 구성·가격 안내
          </h1>
          <p className="mt-3 max-w-[560px] text-[14.5px] leading-relaxed text-charcoal-600">
            영어(Reading·Language Usage) 또는 수학 중 한 과목만 구매하실 수도 있고, 두 과목을 함께
            구매하시면 할인된 콤보 가격이 적용됩니다.
          </p>
        </div>
      </section>

      {/* 2. 과목별 단일 구매 — 기존 MapSection 재사용 */}
      <MapSection />

      {/* 3. 영어 + 수학 콤보 */}
      <section id="combo" className="scroll-mt-20 border-b border-ivory-300 bg-ivory-200/40 py-16 sm:py-20">
        <div className="mx-auto max-w-[680px] px-5 sm:px-8">
          <p className="font-label text-[10.5px] uppercase tracking-[0.14em] text-brass-500">Combo</p>
          <h2 className="mt-2.5 font-display text-[22px] font-semibold text-navy-950 sm:text-[25px]">
            영어 + 수학 같이 구매하기
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-charcoal-600">
            영어와 수학을 각각 같은 분량으로 함께 구매하실 때 적용되는 가격입니다. 예를 들어 100P 콤보는
            영어 100P + 수학 100P를 함께 제공하며, 두 과목을 따로 구매하는 것보다 저렴합니다.
          </p>
          <div className="mt-4 max-w-[480px]">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className={headCellCls}>구성</th>
                  <th className={headCellCls}>가격</th>
                </tr>
              </thead>
              <tbody>
                {mapComboVolumes.map((v) => (
                  <tr key={v.pages}>
                    <td className={cellCls}>영어 {v.label} + 수학 {v.label}</td>
                    <td className={cellCls}>{formatKRW(v.priceKRW)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2.5 text-[12px] leading-relaxed text-charcoal-600/80">
            분량에 관계없이 두 과목 모두 Student Workbook + Answer &amp; Explanation 구성이 포함되며,
            Standard 난이도 기준입니다. Advanced Practice를 포함한 콤보 구성은 상담으로 안내해 드립니다.
          </p>
          <TrustStrip />

          <a
            href={siteConfig.kakaoChannelUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-noble mt-6 inline-flex min-h-[50px] items-center justify-center gap-2 bg-navy-900 px-7 text-[14px] font-medium text-ivory-100 transition-colors hover:bg-navy-800"
          >
            <MessageCircle size={16} />
            영어 + 수학 콤보 상담
          </a>
        </div>
      </section>
    </div>
  );
}
