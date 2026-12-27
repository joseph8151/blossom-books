import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { formatKRW } from "@/data/pricing";
import TrustStrip from "@/components/common/TrustStrip";

// 폴란드·체코 의과대학 영어 트랙 입학시험 문의에만 카카오톡으로 직접
// 전달하는 비공개 구성·가격표입니다. 보건복지부 해외 의사면허 인정 목록에
// 폴란드 3개·체코 1개 의대가 포함되어 있어 실제 한국 학생들이 지원하는
// 경로입니다. 다만 헝가리·필리핀과 달리 대학별 입학시험 형식 차이가 커서
// (일부는 생물·화학만, 일부는 물리까지 포함) 특정 시험명을 단정하지 않고
// 일반적인 출제 경향 위주로 안내합니다. 홈/헤더/푸터/사이트맵/다른
// /quote-* 페이지 어디와도 연결하지 않으며, 검색 노출도 막아둡니다(아래
// robots 설정).
export const metadata = {
  title: "폴란드·체코 의과대학 입학시험 구성·가격 안내",
  description: "카카오톡 상담에서 안내하는 폴란드·체코 의과대학 영어 트랙 입학시험 구성·가격표입니다.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://blossombooks.org/quote-poland-czech-medical/" },
  openGraph: {
    title: "Blossom Books 폴란드·체코 의과대학 입학시험 구성 안내",
    description: "카카오톡 상담에서 안내하는 폴란드·체코 의과대학 영어 트랙 입학시험 구성·가격표입니다.",
    url: "https://blossombooks.org/quote-poland-czech-medical/",
  },
};

const cellCls = "border border-ivory-300 px-4 py-3 text-[13.5px]";
const headCellCls =
  "border border-ivory-300 bg-ivory-200/70 px-4 py-3 text-left font-label text-[11px] uppercase tracking-[0.08em] text-navy-800/70";

const subjects = ["생물학 (Biology)", "화학 (Chemistry)", "물리학 (Physics)", "영어 (English, B2 이상)"];

// 해외 의대 입학시험 전용 분량·가격 — 헝가리·필리핀 의대 페이지와 동일하게
// 200/300/400P로 구성합니다.
const medAbroadVolumes = [
  { pages: 200, label: "200P", priceKRW: 290000 },
  { pages: 300, label: "300P", priceKRW: 390000 },
  { pages: 400, label: "400P", priceKRW: 490000 },
];

export default function QuotePolandCzechMedicalPage() {
  return (
    <div className="mx-auto max-w-[880px] px-5 py-14 lg:px-8 lg:py-20">
      {/* 0. 유틸 바 */}
      <span className="inline-flex items-center rounded-full border border-ivory-300 bg-ivory-200/50 px-3 py-1 font-label text-[10.5px] uppercase tracking-[0.1em] text-charcoal-600/80">
        카톡 상담용 구성표 · 홈 메뉴에 없음 · 폴란드·체코 의과대학 입학시험 전용
      </span>

      {/* 1. H1 + 한 줄 */}
      <h1 className="mt-5 font-display text-[30px] font-semibold text-navy-950 sm:text-[34px]">
        폴란드·체코 의과대학 입학시험 구성·가격 안내
      </h1>
      <p className="mt-3 max-w-[680px] text-[14.5px] leading-relaxed text-charcoal-600">
        폴란드·체코 의과대학 영어 트랙은 대학마다 자체 입학시험을 치르며, 형식 차이가 큰 편입니다. 생물학·
        화학 두 과목만 보는 학교도 있고, 물리학까지 포함하는 학교도 있습니다. 영어 강의 프로그램인 만큼
        대부분 B2 수준 이상의 영어 능력도 함께 요구됩니다. 지원 학교를 확인한 뒤 해당 학교 기준에 맞춰
        구성해 드립니다.
      </p>

      {/* 1.5. 상담 안내 */}
      <div className="mt-6 border-l-2 border-brass-500 bg-ivory-200/40 p-5">
        <p className="text-[13.5px] leading-[1.9] text-charcoal-700">
          지원하시는 학교명을 알려주시면 해당 학교의 입학시험 범위(생물·화학만 보는지, 물리까지 포함하는지)
          를 확인해 구성해 드립니다. 아직 학교를 정하지 않으셨다면 일반적인 생물·화학 중심 구성으로 먼저
          시작하실 수 있습니다.
        </p>
      </div>

      {/* 2. 과목 구성 */}
      <section className="mt-10">
        <h2 className="font-display text-[18px] font-semibold text-navy-950">과목 구성</h2>
        <p className="mt-1.5 max-w-[640px] text-[12.5px] leading-relaxed text-charcoal-600">
          학교에 따라 아래 중 일부만 평가하거나 전 영역을 평가합니다.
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

      {/* 3. 가격표 */}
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

      {/* 4. 안내 */}
      <p className="mt-10 max-w-[680px] text-[12.5px] leading-relaxed text-charcoal-600/80">
        특정 학교의 기출 문제를 복제하지 않고, 학교별로 공개된 입학 요강과 일반적으로 요구되는 생물학·화학·
        물리학 개념을 분석해 독립적으로 제작합니다. 대학별 입학 기준이 수시로 바뀔 수 있어, 최신 요강은
        지원 대학 홈페이지에서도 함께 확인하시길 권장합니다.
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
