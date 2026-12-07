import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { prepTracks } from "@/data/prepTracks";

export const metadata = {
  title: "시험별 가이드 — 어떤 시험을 준비하시나요?",
  description:
    "SR·MAP·CAT4·ISEE·WIDA·SAT·AP·TOEFL·IELTS·PTE·OET 등 시험별로 대상 학생, 평가 영역, 준비 순서를 한눈에 확인하세요.",
  alternates: { canonical: "https://blossombooks.org/prep/" },
  openGraph: {
    title: "Blossom Books 시험별 가이드",
    description:
      "SR·MAP·CAT4·ISEE·WIDA·SAT·AP·TOEFL·IELTS·PTE·OET 등 시험별로 대상 학생, 평가 영역, 준비 순서를 한눈에 확인하세요.",
    url: "https://blossombooks.org/prep/",
  },
};

export default function PrepIndexPage() {
  return (
    <div>
      <section className="paper-rule border-b border-navy-800/12 bg-ivory-100 py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <p className="font-label text-[11px] uppercase tracking-[0.18em] text-brass-500">Exam Prep Guides</p>
          <h1 className="mt-3 font-display text-[32px] font-semibold leading-tight text-navy-950 sm:text-[40px]">
            어떤 시험을 준비하시나요?
          </h1>
          <p className="mt-5 max-w-2xl text-[14.5px] leading-[1.9] text-charcoal-600">
            시험마다 대상 학생, 평가 영역, 준비 순서가 다릅니다. 시험을 선택하면 해당 시험에 맞춘 가이드를
            바로 확인할 수 있습니다.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {prepTracks.map((t) => (
              <Link
                key={t.slug}
                href={`/prep/${t.slug}`}
                className="lift group flex flex-col border border-navy-800/12 bg-ivory-100 p-6 shadow-card"
              >
                <p className="font-label text-[10.5px] uppercase tracking-[0.14em] text-brass-500">{t.name}</p>
                <h2 className="mt-2 font-display text-[19px] font-semibold text-navy-950">{t.ko}</h2>
                <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-charcoal-600 line-clamp-3">
                  {t.intro}
                </p>
                <p className="mt-4 flex items-center gap-1.5 text-[13px] font-medium text-navy-900 transition-colors group-hover:text-brass-500">
                  가이드 보기
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </p>
              </Link>
            ))}
          </div>

          <p className="mt-10 max-w-2xl text-[13px] leading-relaxed text-charcoal-600/80">
            목록에 없는 시험도 준비 가능합니다. 학년과 시험명을 알려주시면 상담을 통해 구성을 안내해
            드립니다.
          </p>
        </div>
      </section>
    </div>
  );
}
