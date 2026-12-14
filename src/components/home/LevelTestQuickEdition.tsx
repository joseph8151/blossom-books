import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { quickVersionOptions, formatKRW } from "@/data/pricing";

// 영어·국어·수학 레벨테스트의 "엄선 퀵 에디션"(20P/40P) 프로모션을
// 메인 홈페이지에도 짧게 노출합니다. 가격 할인 배너처럼 보이지 않도록
// 큐레이션(엄선)을 강조하는 절제된 에디토리얼 톤으로 구성하며, 결제
// 동선 없이 카카오톡 상담으로만 연결합니다.
const subjects = ["영어", "국어", "수학"];

export default function LevelTestQuickEdition() {
  return (
    <section className="border-b border-navy-800/12 bg-ivory-200/50 py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <span className="eyebrow">Quick Edition</span>
            <h2 className="mt-4 font-display text-[24px] font-semibold leading-[1.3] text-navy-950 sm:text-[28px]">
              레벨테스트에서 가장 자주 나오는 유형만{" "}
              <span className="foil-text">엄선</span>했습니다
            </h2>
            <p className="mt-4 max-w-lg text-[14px] leading-[1.85] text-charcoal-600">
              전 영역을 다 담은 본 교재 전에, 영어·국어·수학 레벨테스트에서 반복적으로 출제되는 핵심
              유형만 추려 짧게 구성한 에디션입니다. 교재 스타일과 난이도를 먼저 확인하고 싶을 때
              적합합니다.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {subjects.map((s) => (
                <span
                  key={s}
                  className="border border-navy-800/15 bg-ivory-100 px-3.5 py-1.5 font-label text-[11px] font-semibold uppercase tracking-[0.08em] text-navy-800/80"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="border border-navy-800/12 bg-ivory-100 shadow-card">
            {quickVersionOptions.map((v, i) => (
              <div
                key={v.pages}
                className={`flex items-center justify-between px-6 py-5 ${i > 0 ? "border-t border-navy-800/10" : ""}`}
              >
                <div>
                  <p className="font-label text-[10.5px] uppercase tracking-[0.1em] text-brass-500">{v.tierKo}</p>
                  <p className="mt-1 font-display text-[17px] font-semibold text-navy-950">{v.label}</p>
                </div>
                <p className="font-display text-[19px] font-semibold text-navy-950">{formatKRW(v.priceKRW)}</p>
              </div>
            ))}
            <div className="border-t border-navy-800/10 px-6 py-5">
              <a
                href={siteConfig.kakaoChannelUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-noble inline-flex w-full items-center justify-center gap-2 bg-navy-900 px-6 py-3 text-[13.5px] font-medium text-ivory-100 transition-colors hover:bg-navy-800"
              >
                <MessageCircle size={14} />
                과목·학년 알려주고 상담하기
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
