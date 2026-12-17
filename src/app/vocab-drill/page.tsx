import Link from "next/link";
import { ArrowRight, MessageCircle, BookOpenText, PenLine, Calculator } from "lucide-react";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "단어장·드릴북 출시 안내",
  description:
    "기존 문제집에 이어 영어 단어장·국어 맞춤법 드릴·수학 연산 드릴북을 출시했습니다. 분량·가격과 구매 방법을 확인하세요.",
  alternates: { canonical: "https://blossombooks.org/vocab-drill/" },
};

const lines = [
  {
    icon: BookOpenText,
    en: "English Vocabulary",
    ko: "영어 단어장",
    desc: "레벨테스트·SR·TOEIC Bridge·WIDA·SCAT·FCE·AP 등 시험별로 자주 나오는 어휘를 모은 단어장입니다. 동의어·반의어·접두사·접미사·문맥 어휘 문제로 구성됩니다.",
  },
  {
    icon: PenLine,
    en: "Korean Spelling & Dictation",
    ko: "국어 맞춤법·받아쓰기 드릴",
    desc: "7세 후반(한글 뗀 뒤)부터 초5~6까지 5단계로 구성됩니다. 받아쓰기 수요가 몰려 있는 초1~2까지는 받아쓰기, 초3부터는 띄어쓰기·헷갈리는 말 중심의 맞춤법 드릴로 구성이 바뀝니다.",
  },
  {
    icon: Calculator,
    en: "Math Calculation Drill",
    ko: "수학 연산 드릴북",
    desc: "7세(예비초)부터 중1까지 6~7단계로 구성됩니다. 사고력 수학 레벨테스트를 준비하는 학생도 연산 속도는 별도로 챙기는 경우가 많아, 본 교재와 함께 많이 찾습니다.",
  },
];

const priceRows = [
  { label: "100P", priceKRW: "₩120,000" },
  { label: "200P", priceKRW: "₩190,000" },
];

export default function VocabDrillPage() {
  return (
    <div>
      {/* 히어로 */}
      <section className="paper-rule border-b border-navy-800/12 bg-ivory-100 py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <p className="font-label text-[11px] uppercase tracking-[0.18em] text-brass-500">
            New · Vocab &amp; Drill Add-on
          </p>
          <h1 className="mt-4 font-display text-[28px] font-semibold leading-tight text-navy-950 sm:text-[38px]">
            문제집에 이어, <span className="foil-text">단어장·드릴북</span>을
            <br />
            출시했습니다.
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-[1.9] text-charcoal-600">
            기존 문제집(개념서+문제집+해설집)에 더해, 반복 연습이 특히 중요한 영역만 따로 묶은 단어장·드릴북을
            새로 선보입니다. 본 교재를 대체하는 상품이 아니라, 함께 구매해 어휘·맞춤법·연산처럼 반복이 필요한
            영역을 더 탄탄하게 보완하는 보조 교재입니다.
          </p>
        </div>
      </section>

      {/* 3개 라인 */}
      <section className="border-b border-navy-800/12 bg-ivory-200/50 py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <p className="max-w-2xl font-display text-[19px] font-medium leading-snug text-navy-950 sm:text-[22px]">
            과목별로 세 가지 라인을 준비했습니다.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {lines.map(({ icon: Icon, en, ko, desc }) => (
              <div key={ko} className="border border-navy-800/12 bg-ivory-100 p-6">
                <Icon size={22} className="text-brass-500" strokeWidth={1.6} />
                <p className="mt-4 font-label text-[10.5px] uppercase tracking-[0.12em] text-brass-500">{en}</p>
                <h3 className="mt-1.5 font-display text-[18px] font-semibold text-navy-950">{ko}</h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-charcoal-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 분량·가격 */}
      <section className="border-b border-navy-800/12 bg-ivory-100 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <h2 className="font-display text-[22px] font-semibold text-navy-950 sm:text-[25px]">분량·가격</h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-charcoal-600">
            세 라인 모두 동일한 분량·가격 구조를 사용하며, 본 교재와 별도로 구매하실 수 있는 보조 상품입니다.
          </p>
          <div className="mt-6 max-w-sm">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border border-ivory-300 bg-ivory-200/70 px-4 py-2.5 text-left font-label text-[10.5px] uppercase tracking-[0.08em] text-navy-800/70">
                    구성
                  </th>
                  <th className="border border-ivory-300 bg-ivory-200/70 px-4 py-2.5 text-left font-label text-[10.5px] uppercase tracking-[0.08em] text-navy-800/70">
                    가격
                  </th>
                </tr>
              </thead>
              <tbody>
                {priceRows.map((r) => (
                  <tr key={r.label}>
                    <td className="border border-ivory-300 px-4 py-2.5 text-[13.5px]">{r.label} + 해설집</td>
                    <td className="border border-ivory-300 px-4 py-2.5 text-[13.5px]">{r.priceKRW}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12.5px] leading-relaxed text-charcoal-600/80">
            정답과 함께 한글 상세 해설이 포함됩니다. 지원 학원·학교의 출제 범위가 있는 경우 해당 범위에 맞춰
            학원별 맞춤 제작도 가능합니다.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ivory-200/50 py-14 lg:py-16">
        <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
          <p className="font-display text-[20px] font-semibold text-navy-950 sm:text-[23px]">
            어떤 과목·학년의 단어장·드릴북이 필요하신지 알려주세요.
          </p>
          <p className="mt-3 text-[13.5px] leading-relaxed text-charcoal-600">
            본 교재와 함께 구매하실지, 단어장·드릴북만 먼저 시작하실지도 상담에서 편하게 정하실 수 있습니다.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={siteConfig.kakaoChannelUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-noble group inline-flex items-center gap-2 bg-navy-900 px-6 py-3.5 text-[14px] font-medium text-ivory-100 shadow-soft transition-all hover:-translate-y-0.5 hover:bg-navy-800"
            >
              <MessageCircle size={16} />
              카카오톡으로 문의하기
            </a>
            <Link
              href="/books"
              className="inline-flex items-center gap-2 border border-navy-800/25 px-6 py-3.5 text-[14px] font-medium text-navy-900 transition-colors hover:border-navy-800/50"
            >
              본 교재 먼저 둘러보기
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
