import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { formatKRW } from "@/data/pricing";
import TrustStrip from "@/components/common/TrustStrip";

// 필리핀 의과대학(College of Medicine) 입학시험(NMAT) 문의에만 카카오톡으로
// 직접 전달하는 비공개 구성·가격표입니다. 실제 운영 중인 카탈로그 상품이
// 없는 전량 주문 제작 영역이라, 헝가리 의대 페이지와 동일한 패턴으로
// 작성합니다. 보건복지부가 해외 의사면허 인정 대상으로 공개한 국가·대학
// 목록에 필리핀 의대 18곳이 포함되어 있고, 실제로 한국 학생들이 지원하는
// 경로입니다. NMAT는 College of Medicine(의학과) 입학을 위한 시험이며,
// 치의학·약학은 별도 입학 절차를 사용하므로 이 페이지는 의학과로 범위를
// 한정합니다. 홈/헤더/푸터/사이트맵/다른 /quote-* 페이지 어디와도
// 연결하지 않으며, 검색 노출도 막아둡니다(아래 robots 설정).
export const metadata = {
  title: "필리핀 의과대학 입학시험(NMAT) 구성·가격 안내",
  description: "카카오톡 상담에서 안내하는 필리핀 의과대학 입학시험(NMAT) 구성·가격표입니다.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://blossombooks.org/quote-philippines-medical/" },
  openGraph: {
    title: "Blossom Books 필리핀 의과대학 입학시험 구성 안내",
    description: "카카오톡 상담에서 안내하는 필리핀 의과대학 입학시험(NMAT) 구성·가격표입니다.",
    url: "https://blossombooks.org/quote-philippines-medical/",
  },
};

const cellCls = "border border-ivory-300 px-4 py-3 text-[13.5px]";
const headCellCls =
  "border border-ivory-300 bg-ivory-200/70 px-4 py-3 text-left font-label text-[11px] uppercase tracking-[0.08em] text-navy-800/70";

const parts = [
  {
    title: "Part 1 · Mental Ability",
    items: ["Verbal Reasoning", "Inductive Reasoning", "Perceptual Acuity"],
  },
  {
    title: "Part 2 · Academic Proficiency",
    items: ["Biology", "Chemistry", "Physics", "Social Science"],
  },
];

// 해외 의대 입학시험 전용 분량·가격 — 헝가리 의대 페이지와 동일하게
// 200/300/400P로 구성합니다.
const medAbroadVolumes = [
  { pages: 200, label: "200P", priceKRW: 290000 },
  { pages: 300, label: "300P", priceKRW: 390000 },
  { pages: 400, label: "400P", priceKRW: 490000 },
];

export default function QuotePhilippinesMedicalPage() {
  return (
    <div className="mx-auto max-w-[880px] px-5 py-14 lg:px-8 lg:py-20">
      {/* 0. 유틸 바 */}
      <span className="inline-flex items-center rounded-full border border-ivory-300 bg-ivory-200/50 px-3 py-1 font-label text-[10.5px] uppercase tracking-[0.1em] text-charcoal-600/80">
        카톡 상담용 구성표 · 홈 메뉴에 없음 · 필리핀 의과대학 입학시험 전용
      </span>

      {/* 1. H1 + 한 줄 */}
      <h1 className="mt-5 font-display text-[30px] font-semibold text-navy-950 sm:text-[34px]">
        필리핀 의과대학 입학시험(NMAT) 구성·가격 안내
      </h1>
      <p className="mt-3 max-w-[680px] text-[14.5px] leading-relaxed text-charcoal-600">
        필리핀 College of Medicine(의학과) 입학을 위해서는 NMAT(National Medical Admission Test)를
        치러야 합니다. Part 1(Mental Ability)과 Part 2(Academic Proficiency) 두 영역으로 구성되며,
        대학마다 요구하는 NMAT 백분위 기준이 다릅니다.
      </p>

      {/* 1.5. 상담 안내 */}
      <div className="mt-6 border-l-2 border-brass-500 bg-ivory-200/40 p-5">
        <p className="text-[13.5px] leading-[1.9] text-charcoal-700">
          지원하시는 학교와 목표 NMAT 백분위를 알려주시면 더 정확하게 안내해 드립니다. Part 1·Part 2 전
          영역 대비 교재를 원하시는지, 약한 과목 위주로 준비하실지도 말씀해 주세요.
        </p>
      </div>

      {/* 2. 시험 구성 */}
      <section className="mt-10">
        <h2 className="font-display text-[18px] font-semibold text-navy-950">시험 구성</h2>
        <p className="mt-1.5 max-w-[640px] text-[12.5px] leading-relaxed text-charcoal-600">
          NMAT는 두 Part로 나뉩니다. 전 영역 대비 또는 특정 Part·과목 위주로 선택하실 수 있습니다.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {parts.map((p) => (
            <div key={p.title} className="border border-ivory-300 bg-white p-5">
              <p className="font-label text-[10.5px] uppercase tracking-[0.12em] text-brass-500">{p.title}</p>
              <ul className="mt-3 space-y-1.5 text-[13px] leading-relaxed text-charcoal-700">
                {p.items.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 가격표 */}
      <section className="mt-12">
        <h2 className="font-display text-[18px] font-semibold text-navy-950">분량·가격</h2>
        <p className="mt-1.5 text-[12.5px] text-charcoal-600">200P / 300P / 400P 중 선택하실 수 있습니다. Part·과목별 동일 단가입니다.</p>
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
          정답과 함께 한글 상세 해설이 포함됩니다. Part 1·Part 2를 함께 준비하실 경우 영역별로 분량을 나눠
          구성해 드립니다.
        </p>
        <TrustStrip />
      </section>

      {/* 4. 안내 */}
      <p className="mt-10 max-w-[680px] text-[12.5px] leading-relaxed text-charcoal-600/80">
        실제 NMAT 기출 문제를 복제하지 않고, CEM(Center for Educational Measurement)이 공개한 시험 구성과
        일반적인 출제 범위를 분석해 독립적으로 제작합니다. 지원 학교와 목표 백분위를 알려주시면 참고해
        구성을 안내해 드립니다.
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
