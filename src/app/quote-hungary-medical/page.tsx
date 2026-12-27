import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { formatKRW } from "@/data/pricing";
import TrustStrip from "@/components/common/TrustStrip";

// 헝가리 의과대학(세멜바이스·데브레첸·페치·세게드 등) 영어 트랙 입학시험
// 문의에만 카카오톡으로 직접 전달하는 비공개 구성·가격표입니다. 실제
// 운영 중인 카탈로그 상품이 없는 전량 주문 제작 영역이라, UK/CA/AU 교과
// 페이지와 동일하게 "관련 교재" 섹션 없이 구성·가격 안내 위주로
// 작성합니다. 홈/헤더/푸터/사이트맵/다른 /quote-* 페이지 어디와도
// 연결하지 않으며, 검색 노출도 막아둡니다(아래 robots 설정).
export const metadata = {
  title: "헝가리 의과대학 입학시험 구성·가격 안내",
  description: "카카오톡 상담에서 안내하는 헝가리 의과대학 영어 트랙 입학시험 구성·가격표입니다.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://blossombooks.org/quote-hungary-medical/" },
  openGraph: {
    title: "Blossom Books 헝가리 의과대학 입학시험 구성 안내",
    description: "카카오톡 상담에서 안내하는 헝가리 의과대학 영어 트랙 입학시험 구성·가격표입니다.",
    url: "https://blossombooks.org/quote-hungary-medical/",
  },
};

const cellCls = "border border-ivory-300 px-4 py-3 text-[13.5px]";
const headCellCls =
  "border border-ivory-300 bg-ivory-200/70 px-4 py-3 text-left font-label text-[11px] uppercase tracking-[0.08em] text-navy-800/70";

const departments = ["의학과 (Medicine)", "치의학과 (Dentistry)", "약학과 (Pharmacy)"];
const subjects = ["생물학 (Biology)", "화학 (Chemistry)", "일반 영어 (General English)", "의학 영어 (Medical English)"];

// 해외 의대 입학시험 전용 분량·가격 — 60P/100P는 제공하지 않고,
// 200/300/400P로 구성합니다. 200P·300P는 공용 volumeOptions과 동일
// 단가(90,000 + 1,000 × 페이지)이며, 400P도 같은 공식을 그대로
// 적용했습니다.
const medAbroadVolumes = [
  { pages: 200, label: "200P", priceKRW: 290000 },
  { pages: 300, label: "300P", priceKRW: 390000 },
  { pages: 400, label: "400P", priceKRW: 490000 },
];

export default function QuoteHungaryMedicalPage() {
  return (
    <div className="mx-auto max-w-[880px] px-5 py-14 lg:px-8 lg:py-20">
      {/* 0. 유틸 바 */}
      <span className="inline-flex items-center rounded-full border border-ivory-300 bg-ivory-200/50 px-3 py-1 font-label text-[10.5px] uppercase tracking-[0.1em] text-charcoal-600/80">
        카톡 상담용 구성표 · 홈 메뉴에 없음 · 헝가리 의과대학 입학시험 전용
      </span>

      {/* 1. H1 + 한 줄 */}
      <h1 className="mt-5 font-display text-[30px] font-semibold text-navy-950 sm:text-[34px]">
        헝가리 의과대학 입학시험 구성·가격 안내
      </h1>
      <p className="mt-3 max-w-[680px] text-[14.5px] leading-relaxed text-charcoal-600">
        세멜바이스·데브레첸·페치·세게드 등 헝가리 의과대학 영어 트랙 입학시험은 생물학·화학과 영어(일반
        영어·의학 영어)를 평가합니다. 학교마다 과목 비중과 출제 범위가 다를 수 있어, 지원 학과와 준비하실
        과목을 확인한 뒤 구성·비용을 안내해 드립니다.
      </p>

      {/* 1.5. 상담 안내 — 실제 카카오톡 상담에서 확인하는 내용 */}
      <div className="mt-6 border-l-2 border-brass-500 bg-ivory-200/40 p-5">
        <p className="text-[13.5px] leading-[1.9] text-charcoal-700">
          혹시 의학과, 치의학과, 약학과 중 어느 학과를 준비하고 계실까요? 생물학, 화학, 일반 영어, 의학 영어
          전 과목 대비 교재를 희망하시는지, 특정 과목 위주로 준비하시는지도 말씀해 주시면 교재 구성 및 비용
          안내드리겠습니다.
        </p>
      </div>

      {/* 2. 학과 선택 */}
      <section className="mt-10">
        <h2 className="font-display text-[18px] font-semibold text-navy-950">학과 선택</h2>
        <p className="mt-1.5 max-w-[640px] text-[12.5px] leading-relaxed text-charcoal-600">
          학과에 따라 요구되는 평가 영역과 기준이 다를 수 있습니다.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {departments.map((d) => (
            <span
              key={d}
              className="border border-navy-800/15 bg-ivory-100 px-3.5 py-1.5 font-label text-[11px] font-semibold uppercase tracking-[0.06em] text-navy-800/80"
            >
              {d}
            </span>
          ))}
        </div>
      </section>

      {/* 3. 과목 구성 */}
      <section className="mt-8">
        <h2 className="font-display text-[18px] font-semibold text-navy-950">과목 구성</h2>
        <p className="mt-1.5 max-w-[640px] text-[12.5px] leading-relaxed text-charcoal-600">
          전 과목 대비 교재를 원하시는지, 특정 과목 위주로 준비하실지 선택하실 수 있습니다.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {subjects.map((s) => (
            <span
              key={s}
              className="border border-brass-500/40 bg-brass-500/[0.06] px-3.5 py-1.5 font-label text-[11px] font-semibold uppercase tracking-[0.06em] text-brass-600"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* 4. 가격표 */}
      <section className="mt-12">
        <h2 className="font-display text-[18px] font-semibold text-navy-950">분량·가격</h2>
        <p className="mt-1.5 text-[12.5px] text-charcoal-600">200P / 300P / 400P 중 선택하실 수 있습니다. 과목별 동일 단가입니다.</p>
        <div className="mt-4">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className={headCellCls}>구성</th>
                <th className={headCellCls}>가격</th>
              </tr>
            </thead>
            <tbody>
              {medAbroadVolumes.map((v) => (
                <tr key={v.pages}>
                  <td className={cellCls}>{v.label} 문제집 + 해설집</td>
                  <td className={cellCls}>{formatKRW(v.priceKRW)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2.5 text-[12px] leading-relaxed text-charcoal-600/80">
          정답과 함께 한글 상세 해설이 포함됩니다. 과목을 여러 개 함께 준비하실 경우 과목별로 분량을 나눠
          구성해 드립니다.
        </p>
        <TrustStrip />
      </section>

      {/* 5. 안내 */}
      <p className="mt-10 max-w-[680px] text-[12.5px] leading-relaxed text-charcoal-600/80">
        특정 학교의 기출 문제를 복제하지 않고, 학과·과목별로 일반적으로 요구되는 생물학·화학 개념과 영어
        독해·어휘 수준을 분석해 독립적으로 제작합니다. 지원 학교명을 알려주시면 참고해 구성을 안내해
        드립니다.
      </p>

      {/* 6. CTA */}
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
