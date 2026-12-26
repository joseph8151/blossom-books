import { MessageCircle, BookOpenText, Layers, ListChecks, ClipboardList } from "lucide-react";
import { siteConfig } from "@/data/site";
import { formatKRW } from "@/data/pricing";
import TrustStrip from "@/components/common/TrustStrip";

// AR(Accelerated Reader) 레벨 리딩 전용으로 카카오톡 상담에서 직접 전달하는
// 비공개 구성·가격표입니다. 홈/헤더/푸터/사이트맵/다른 /quote-* 페이지
// 어디와도 연결하지 않으며, 검색 노출도 막아둡니다(아래 robots 설정). 본
// 교재 가격은 이 페이지 전용 단가(20P 퀵 에디션 + 100/200/300P)를 사용하며
// 공용 volumeOptions·quickVersionOptions와는 별도입니다. AR 자체 퀴즈·
// 점수·포인트 제도를 그대로 복제하지 않고, 같은 형식의 연습 문제로
// 구성합니다.
export const metadata = {
  title: "AR 레벨 리딩 구성·가격 안내",
  description: "카카오톡 상담에서 안내하는 AR(Accelerated Reader) 레벨 리딩 구성·가격표입니다.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://blossombooks.org/quote-ar/" },
  openGraph: {
    title: "Blossom Books AR 레벨 리딩 구성 안내",
    description: "카카오톡 상담에서 안내하는 AR(Accelerated Reader) 레벨 리딩 구성·가격표입니다.",
    url: "https://blossombooks.org/quote-ar/",
    images: ["https://blossombooks.org/quote-ar/opengraph-image"],
  },
};

const cellCls = "border border-ivory-300 px-4 py-3 text-[13.5px]";
const headCellCls =
  "border border-ivory-300 bg-ivory-200/70 px-4 py-3 text-left font-label text-[11px] uppercase tracking-[0.08em] text-navy-800/70";

const formats = [
  {
    icon: ListChecks,
    title: "AR 레벨별 리딩 문제집",
    desc: "AR 레벨(ATOS 1점대 · 2점대 · 3점대 등)에 맞춘 원본 이야기·정보글에 AR 퀴즈 형식 문제를 붙였습니다. 지문 1개당 5문항 또는 10문항, 4지선다로 책을 읽고 기억해서 푸는 사실 확인 위주 구성입니다.",
  },
  {
    icon: Layers,
    title: "챕터북 스타일 구성",
    desc: "하나의 이야기를 여러 챕터로 나눠 길게 읽고, 챕터마다 퀴즈를 푸는 방식입니다. 실제 AR 책 읽기 방식과 가장 비슷하게 연습할 수 있습니다.",
  },
];

// 이 페이지 전용 분량·가격 — 20P 퀵 에디션 + 100/200/300P. 40P·60P는
// 제공하지 않습니다. 공용 volumeOptions·quickVersionOptions와는 별도로
// AR 전용 단가를 직접 정의합니다.
const arVolumes = [
  { pages: 20, label: "20P", priceKRW: 90000, note: "퀵 에디션" },
  { pages: 100, label: "100P", priceKRW: 150000 },
  { pages: 200, label: "200P", priceKRW: 250000 },
  { pages: 300, label: "300P", priceKRW: 330000 },
];

// AR 어휘 연습(보조 상품) — 본 교재(리딩)와 별도로 구매 가능한 어휘 전용
// 교재입니다. 다른 quote 페이지의 단어장과 동일한 분량·가격 구조(100P/200P)를
// 사용합니다.
const vocabVolumes = [
  { label: "100P", priceKRW: 120000 },
  { label: "200P", priceKRW: 190000 },
];

export default function QuoteArPage() {
  return (
    <div className="mx-auto max-w-[980px] px-5 py-14 lg:px-8 lg:py-20">
      {/* 0. 유틸 바 */}
      <span className="inline-flex items-center rounded-full border border-ivory-300 bg-ivory-200/50 px-3 py-1 font-label text-[10.5px] uppercase tracking-[0.1em] text-charcoal-600/80">
        카톡 상담용 구성표 · 홈 메뉴에 없음 · AR 레벨 리딩 전용
      </span>

      {/* 1. H1 + 한 줄 */}
      <h1 className="mt-5 font-display text-[30px] font-semibold text-navy-950 sm:text-[34px]">
        AR 레벨 리딩 구성·가격 안내
      </h1>
      <p className="mt-3 max-w-[720px] text-[14.5px] leading-relaxed text-charcoal-600">
        AR(Accelerated Reader) 레벨에 맞춰 원본 이야기·정보글과 퀴즈 형식 문제로 구성한 리딩 연습 교재입니다.
        학생의 현재 AR 레벨(ATOS 점수)을 알려주시면 그에 맞춰 구성해 드립니다. 실제 AR 북 퀴즈를 복제하지
        않고, 같은 형식의 독립 지문으로 제작합니다.
      </p>

      {/* 2. 구성 방식 */}
      <section className="mt-10">
        <h2 className="font-display text-[18px] font-semibold text-navy-950">구성 방식</h2>
        <p className="mt-1.5 max-w-[640px] text-[12.5px] leading-relaxed text-charcoal-600">
          두 가지 구성 중 선택하실 수 있습니다. 상담 시 어떤 방식을 원하시는지 알려주세요.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {formats.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-3.5 border border-ivory-300 bg-white p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-brass-500/35 bg-brass-500/[0.07] text-brass-500">
                <Icon size={16} strokeWidth={2.2} />
              </span>
              <div>
                <p className="text-[14px] font-medium text-navy-950">{title}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-charcoal-600">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 가격표 */}
      <section className="mt-12">
        <h2 className="font-display text-[18px] font-semibold text-navy-950">분량·가격</h2>
        <p className="mt-1.5 text-[12.5px] text-charcoal-600">
          20P(퀵 에디션) / 100P / 200P / 300P 중 선택하실 수 있습니다.
        </p>
        <div className="mt-4">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className={headCellCls}>구성</th>
                <th className={headCellCls}>가격</th>
              </tr>
            </thead>
            <tbody>
              {arVolumes.map((v) => (
                <tr key={v.pages}>
                  <td className={cellCls}>
                    {v.label} {v.note ?? "문제집"} + 해설집
                  </td>
                  <td className={cellCls}>{formatKRW(v.priceKRW)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2.5 text-[12px] leading-relaxed text-charcoal-600/80">
          정답과 함께 한글 상세 해설이 포함됩니다. 현재 AR 레벨(ATOS 점수)을 알려주시면 해당 레벨에 맞춰
          구성을 안내해 드립니다.
        </p>
        <TrustStrip />
      </section>

      {/* 4. AR 어휘 연습 — 본 교재와 별도 판매하는 보조 상품 */}
      <section className="mt-12">
        <h2 className="font-display text-[18px] font-semibold text-navy-950">AR 어휘 연습 (Vocabulary Practice)</h2>
        <p className="mt-1.5 max-w-[640px] text-[12.5px] leading-relaxed text-charcoal-600">
          본 교재(리딩)와 별도로 구매하실 수 있는 어휘 전용 교재입니다. AR 어휘 퀴즈와 같은 형식으로, 레벨별
          단어와 문맥 문제로 구성됩니다.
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
              {vocabVolumes.map((v) => (
                <tr key={v.label}>
                  <td className={cellCls}>{v.label} 어휘 연습 + 해설집</td>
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

      {/* 5. 기록지 — 기본 포함 */}
      <section className="mt-12 border border-navy-800/12 bg-ivory-200/40 p-6">
        <div className="flex gap-3.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-brass-500/35 bg-brass-500/[0.07] text-brass-500">
            <ClipboardList size={16} strokeWidth={2.2} />
          </span>
          <div>
            <p className="font-label text-[10.5px] uppercase tracking-[0.12em] text-brass-500">기본 포함</p>
            <p className="mt-1 text-[14px] font-medium text-navy-950">퀴즈 점수·포인트 기록지</p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-charcoal-600">
              지문별 퀴즈 점수(85% 이상 통과 기준)와 누적 포인트를 기록할 수 있는 기록지가 모든 분량에 기본
              포함됩니다. 학생이 꾸준히 읽은 양을 눈으로 확인할 수 있어 학부모님 반응이 좋습니다.
            </p>
          </div>
        </div>
      </section>

      {/* 6. 안내 */}
      <p className="mt-10 max-w-[680px] text-[12.5px] leading-relaxed text-charcoal-600/80">
        <BookOpenText size={12} className="mr-1 inline-block align-[-1px] text-brass-500" />
        학생의 현재 AR 레벨·학년이나 반 배정 기준에 맞춰 난이도·분량을 조정해드릴 수 있습니다. 필요한 구성을
        카카오톡으로 편하게 문의해 주세요.
      </p>

      {/* 7. CTA */}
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
