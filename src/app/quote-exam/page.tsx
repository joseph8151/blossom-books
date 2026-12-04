import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { volumeOptions, formatKRW } from "@/data/pricing";
import ExamChips from "./ExamChips";
import TrustStrip from "@/components/common/TrustStrip";

// 성인·취업·유학·대입 영어/수학(OET·MET·CELBAN·CELPIP·PTE·부산외대 FLAT·SPA·SAT) 문의에만
// 카카오톡으로 직접 전달하는 비공개 구성·가격표입니다. 홈/헤더/푸터/사이트맵/
// /quote 어디와도 연결하지 않으며, 검색 노출도 막아둡니다(아래 robots 설정).
// /quote(레벨테스트·MAP·CAT4)와는 URL·레이아웃 모두 분리된 별도 페이지입니다 — 교차 링크 금지.
export const metadata = {
  title: "시험 구성·가격 안내",
  description: "카카오톡 상담에서 안내하는 시험별 구성표입니다.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://blossombooks.org/quote-exam/" },
  openGraph: {
    title: "Blossom Books 시험 구성 안내",
    description: "카카오톡 상담에서 안내하는 시험별 구성표입니다.",
    url: "https://blossombooks.org/quote-exam/",
    images: ["https://blossombooks.org/quote-exam/opengraph-image"],
  },
};

const cellCls = "border border-ivory-300 px-4 py-3 text-[13.5px]";
const headCellCls =
  "border border-ivory-300 bg-ivory-200/70 px-4 py-3 text-left font-label text-[11px] uppercase tracking-[0.08em] text-navy-800/70";

const exams = [
  "OET",
  "MET",
  "CELBAN",
  "CELPIP",
  "PTE",
  "부산외대 FLAT",
  "SPA(현대차)",
  "SAT 영어",
  "SAT 수학",
  "ESPT",
];

const p60 = volumeOptions.find((v) => v.pages === 60)!;
const p100 = volumeOptions.find((v) => v.pages === 100)!;
const p200 = volumeOptions.find((v) => v.pages === 200)!;

// 공인시험 단어장 — 본 교재와 별도 판매하는 보조 상품
const examVocabVolumes = [
  { label: "100P", priceKRW: 120000 },
  { label: "200P", priceKRW: 190000 },
];

export default function QuoteExamPage() {
  return (
    <div className="mx-auto max-w-[880px] px-5 py-14 lg:px-8 lg:py-20">
      {/* 0. 유틸 바 */}
      <span className="inline-flex items-center rounded-full border border-ivory-300 bg-ivory-200/50 px-3 py-1 font-label text-[10.5px] uppercase tracking-[0.1em] text-charcoal-600/80">
        카톡 상담용 구성표 · 홈 메뉴에 없음
      </span>

      {/* 1. H1 + 한 줄 */}
      <h1 className="mt-5 font-display text-[30px] font-semibold text-navy-950 sm:text-[34px]">시험 구성·가격 안내</h1>
      <p className="mt-3 text-[14.5px] leading-relaxed text-charcoal-600">
        OET · MET · CELBAN · PTE · 부산외대 · SPA(현대차) · SAT 영어 · SAT 수학 · ESPT — 시험마다 STANDARD와
        ADVANCED 또는 INTENSIVE 중 하나를 선택할 수 있습니다. 시험을 확인하신 뒤 카카오톡으로 문의해 주세요.
      </p>

      {/* 1-1. 구매 흐름 — 시험 · 준비 방식 · 분량은 각각 선택합니다 */}
      <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="border-t-2 border-brass-500 bg-ivory-100 p-4">
          <p className="font-label text-[10px] uppercase tracking-[0.12em] text-brass-500">STEP 01 · 시험</p>
          <p className="mt-1 text-[13px] font-medium text-navy-950">아래 칩에서 시험 선택</p>
        </div>
        <div className="border-t-2 border-brass-500 bg-ivory-100 p-4">
          <p className="font-label text-[10px] uppercase tracking-[0.12em] text-brass-500">STEP 02 · 준비 방식</p>
          <p className="mt-1 text-[13px] font-medium text-navy-950">STANDARD / ADVANCED·INTENSIVE</p>
        </div>
        <div className="border-t-2 border-brass-500 bg-ivory-100 p-4">
          <p className="font-label text-[10px] uppercase tracking-[0.12em] text-brass-500">STEP 03 · 분량</p>
          <p className="mt-1 text-[13px] font-medium text-navy-950">60P / 100P / 200P</p>
        </div>
      </div>

      {/* 2. 시험 칩 — 알약형, 모바일 가로 스크롤. ESPT는 클릭 시 같은 페이지 아래 패널 */}
      <ExamChips exams={exams} />

      {/* 2-1. Advanced와 Intensive는 무엇이 다른가요? */}
      <section className="mt-10 border border-ivory-300 bg-white p-6">
        <h2 className="font-display text-[16px] font-semibold text-navy-950">
          Advanced와 Intensive는 무엇이 다른가요?
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.12em] text-navy-800/60">Advanced</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-charcoal-700">
              같은 시험에서 문제 난이도를 한 단계 높인 심화 구성입니다.
            </p>
            <p className="mt-2 text-[11.5px] leading-relaxed text-charcoal-600/70">
              MET · CELPIP · PTE · 부산외대 FLAT · SAT 영어 · SAT 수학
            </p>
          </div>
          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.12em] text-navy-800/60">Intensive</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-charcoal-700">
              특정 영역의 문제량과 실전 훈련을 강화한 집중 구성입니다.
            </p>
            <p className="mt-2 text-[11.5px] leading-relaxed text-charcoal-600/70">OET · CELBAN · SPA · ESPT</p>
          </div>
        </div>
        <p className="mt-4 border-t border-ivory-300 pt-3 text-[12px] leading-relaxed text-charcoal-600/70">
          한 줄 요약 — Advanced = 난이도 강화, Intensive = 훈련량·취약 영역 강화. 페이지 수(문제량)와는 다른
          축이며, 가격은 분량에서만 달라집니다.
        </p>
      </section>

      {/* 3. 공통 분량 표 */}
      <section className="mt-[72px]">
        <h2 className="font-display text-[18px] font-semibold text-navy-950">공통 분량·가격</h2>
        <div className="mt-3">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className={headCellCls}>구성</th>
                <th className={headCellCls}>가격</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={cellCls}>{p60.label} 문제집 + 해설집</td>
                <td className={cellCls}>{formatKRW(p60.priceKRW)}</td>
              </tr>
              <tr>
                <td className={cellCls}>{p100.label} 문제집 + 해설집</td>
                <td className={cellCls}>{formatKRW(p100.priceKRW)}</td>
              </tr>
              <tr>
                <td className={cellCls}>{p200.label} 문제집 + 해설집</td>
                <td className={cellCls}>{formatKRW(p200.priceKRW)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2.5 text-[12px] leading-relaxed text-charcoal-600/80">
          시험·과목마다 문항만 다릅니다. 분량 단가는 같습니다.
        </p>
        <p className="mt-1.5 text-[12px] leading-relaxed text-charcoal-600/80">
          ESPT는 이 페이지 분량 단가를 따릅니다. 세부 모듈이 있으면 카톡에 적어 주세요.
        </p>
        <TrustStrip />
      </section>

      {/* 공인시험 단어장 — 본 교재와 별도 판매하는 보조 상품 */}
      <section className="mt-12">
        <h2 className="font-display text-[18px] font-semibold text-navy-950">공인시험 단어장</h2>
        <p className="mt-1.5 max-w-[640px] text-[12.5px] leading-relaxed text-charcoal-600">
          본 교재와 별도로 구매하실 수 있는 공인시험(OET·PTE·SAT 등) 공통 어휘 교재입니다. 응시 시험에 맞춰 맞춤
          제작도 가능합니다.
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
              {examVocabVolumes.map((v) => (
                <tr key={v.label}>
                  <td className={cellCls}>{v.label} 단어장 + 해설집</td>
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

      {/* 4. SAT 영·수 개별 박스 — 테두리만, 390 카드와 같은 무게 금지 */}
      <section className="mt-10 rounded-xl border border-ivory-300 bg-ivory-100 p-6">
        <h2 className="font-display text-[16px] font-semibold text-navy-950">SAT는 영어·수학 개별 주문</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {["SAT 영어", "SAT 수학"].map((name) => (
            <div key={name} className="border border-ivory-300 bg-ivory-200/30 p-4">
              <p className="text-[13.5px] font-medium text-navy-950">{name}</p>
              <div className="mt-2.5 space-y-1.5 text-[12.5px] text-charcoal-600">
                <div className="flex items-center justify-between">
                  <span>{p60.label}</span>
                  <span className="font-medium text-navy-950">{formatKRW(p60.priceKRW)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{p100.label}</span>
                  <span className="font-medium text-navy-950">{formatKRW(p100.priceKRW)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{p200.label}</span>
                  <span className="font-medium text-navy-950">{formatKRW(p200.priceKRW)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[12px] leading-relaxed text-charcoal-600/80">
          함께 주문하실 경우 단가 × 2이며, 카카오톡에 &ldquo;SAT 영어+수학&rdquo;과 각 분량을 적어 주세요.
        </p>
      </section>

      {/* 7. CTA */}
      <div className="mt-[72px] border-t border-ivory-300 pt-10 text-center">
        <a
          href={siteConfig.kakaoChannelUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 text-[14px] font-medium text-ivory-100 transition-colors hover:bg-navy-800 btn-noble"
        >
          <MessageCircle size={16} />
          카카오톡으로 이 시험 문의하기
        </a>
        <p className="mx-auto mt-5 max-w-lg text-[12px] leading-relaxed text-charcoal-600/80">
          SAT는 영어·수학을 따로 적어 주세요.
        </p>
      </div>
    </div>
  );
}
