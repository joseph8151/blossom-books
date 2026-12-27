"use client";

import { useState } from "react";
import { Copy, Check, ArrowUpRight } from "lucide-react";

const links = [
  {
    title: "SR 테스트 리딩 종합 문제집 (주력 상품)",
    who: "SR 1.0–12.0 레벨 전 구간 · 리딩 100P/200P/300P · 단어 문제집 100P/200P 문의 고객",
    url: "https://blossombooks.org/quote-sr/",
  },
  {
    title: "AR 레벨 리딩",
    who: "AR(Accelerated Reader) 레벨별 리딩·챕터북 스타일 구성 · 20P 퀵 에디션 포함 가격표 · AR 어휘 연습(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-ar/",
  },
  {
    title: "문해원 국어학원",
    who: "국어 문해력 레벨테스트 전용 · 60P/100P/200P/300P · 맞춤법·받아쓰기 드릴(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-munhaewon/",
  },
  {
    title: "사고력 수학학원",
    who: "사고력 수학 레벨테스트 전용 · 60P/100P/200P/300P · 연산 드릴북(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-math-reasoning/",
  },
  {
    title: "누테 수학(중등) 학원",
    who: "중등 수학 심화(닮음·원주각·복합도형·연립방정식) 전용 · 100P/200P/300P · 개념 드릴북(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-nute/",
  },
  {
    title: "TOEIC Bridge",
    who: "TOEIC Bridge(Listening·Reading) 전용 · 60P/100P/200P · 단어장(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-toeic-bridge/",
  },
  {
    title: "WIDA ACCESS",
    who: "WIDA ACCESS(Listening·Reading·Writing·Speaking) 전용 · 100P/200P/300P · 단어장(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-wida/",
  },
  {
    title: "SCAT (단일 시험 전용)",
    who: "SCAT Elementary/Intermediate/Advanced 전용 · 40P/100P/200P · 단어장(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-scat-exam/",
  },
  {
    title: "킨더(유치원) 5세·6세 레벨테스트",
    who: "킨더 5세(Beginner)·6세(Advanced) 레벨테스트 전용 · 60P/100P/200P · 단어 카드북(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-kinder/",
  },
  {
    title: "FCE (Cambridge English: First)",
    who: "FCE(B2 First) 전용 · Use of English·Reading·Listening·Writing · 100P/200P · 단어장(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-fce/",
  },
  {
    title: "초등 고학년 문법 완성 (중등 준비)",
    who: "초등 5~6학년 중등 대비 문법 전용 · 40P/60P/100P/200P/300P · 단어장(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-grammar-prep/",
  },
  {
    title: "학원·학교 레벨테스트",
    who: "영어 · 국어 · 수학 레벨테스트/반 배정 문의 고객 · 과목별 학원 맞춤 단어장/드릴북도 별도 판매(100P/200P)",
    url: "https://blossombooks.org/quote/",
  },
  {
    title: "영어 레벨테스트 (과목 분리)",
    who: "영어 레벨테스트(G1–G6) 전용 · 가격표 + 학년별 샘플 + 학원별 맞춤 레테 대비 단어장(100P/200P)",
    badge: "20P 9만원 · 40P 13만원 퀵 에디션",
    url: "https://blossombooks.org/quote-level-test-english/",
  },
  {
    title: "국어 레벨테스트 (과목 분리)",
    who: "국어 문해력 레벨테스트 전용 · 가격표 + 샘플 + 학원별 맞춤 맞춤법·받아쓰기 드릴(100P/200P)",
    badge: "20P 9만원 · 40P 13만원 퀵 에디션",
    url: "https://blossombooks.org/quote-level-test-korean/",
  },
  {
    title: "수학 레벨테스트 (과목 분리)",
    who: "사고력 수학 레벨테스트(6~7세) 전용 · 가격표 + 샘플 + 학원별 맞춤 연산 드릴북(100P/200P)",
    badge: "20P 9만원 · 40P 13만원 퀵 에디션",
    url: "https://blossombooks.org/quote-level-test-math/",
  },
  {
    title: "학원 레벨테스트 샘플",
    who: "영어 레벨테스트(G1–G6) 실제 샘플 문제를 바로 보여줄 때",
    url: "https://blossombooks.org/quote-level-test-sample/",
  },
  {
    title: "시험 대비 (공인시험·사내영어)",
    who: "OET · MET · CELBAN · PTE · 부산외대 FLAT · SPA · SAT · ESPT 등 문의 고객 · 단어장(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-exam/",
  },
  {
    title: "미국교과·AP",
    who: "G1–G12 영어·수학, Geometry·Algebra·Precalculus·Calculus·AP 문의 고객 · 영단어장(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-us/",
  },
  {
    title: "영국 교과·입학시험",
    who: "Year 1–11 · GCSE · A-level · 11+ · ISEB · UKiset 문의 고객 · 영단어장(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-uk/",
  },
  {
    title: "캐나다 교과",
    who: "Grade 1–12 English·Math, 주(province)별 상급 수학 스트림 문의 고객 · 영단어장(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-ca/",
  },
  {
    title: "호주 교과",
    who: "Foundation–Year 12 English·Maths, Methods/Specialist 문의 고객 · 영단어장(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-au/",
  },
  {
    title: "국제학교 입학시험",
    who: "MAP Growth · CAT4 · ISEE · Oxford Online Placement Test 문의 고객 · MAP Reading 단어장(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-international-school/",
  },
  {
    title: "MAP Growth (과목 분리)",
    who: "MAP Growth 전용 · 영어·수학 개별 구매(60P/100P/200P/300P) + 영어·수학 콤보(100P/200P/300P)",
    url: "https://blossombooks.org/quote-map/",
  },
  {
    title: "사고력·영재 검사 · 경시대회",
    who: "SCAT · CogAT · NNAT · OLSAT · AMC · MATHCOUNTS · MOEMS 문의 고객",
    url: "https://blossombooks.org/quote-scat/",
  },
  {
    title: "경시·영재·시험 대비 (수학·영어·국어·과학)",
    who: "성대 경시·교육청 수학경시·KMO·수학영재원, TOEFL Junior/Primary·리딩 레벨테스트, 초등 문해력·국어, 미국 과학 경시대회(National Science Bee·USABO·USNCO·F=ma·USESO)·과학영재원 대비 문의 고객 · 단어장(100P/200P)도 별도 판매",
    url: "https://blossombooks.org/quote-contest/",
  },
  {
    title: "IB(International Baccalaureate)",
    who: "Math AA·AI, Sciences, Economics, Business Management 토픽 문제집 · 모의고사 · IA/EE/TOK 가이드 문의 고객",
    url: "https://blossombooks.org/quote-ib/",
  },
  {
    title: "국제학교 Admission Full Package",
    who: "국제학교·해외 학교 입학 준비 전체 패키지(상담) 문의 고객",
    url: "https://blossombooks.org/admission-full-package/",
  },
  {
    title: "헝가리 의과대학 입학시험",
    who: "의학과·치의학과·약학과 지원 · 생물학·화학·일반 영어·의학 영어 전 과목 또는 특정 과목 문의 고객",
    url: "https://blossombooks.org/quote-hungary-medical/",
  },
  {
    title: "필리핀 의과대학 입학시험 (NMAT)",
    who: "College of Medicine 지원 · NMAT Part 1(Mental Ability)·Part 2(Biology·Chemistry·Physics·Social Science) 문의 고객",
    url: "https://blossombooks.org/quote-philippines-medical/",
  },
  {
    title: "폴란드·체코 의과대학 입학시험",
    who: "영어 트랙 의대 지원 · 생물학·화학·물리학·영어(B2) 학교별 맞춤 구성 문의 고객",
    url: "https://blossombooks.org/quote-poland-czech-medical/",
  },
];

function LinkRow({ title, who, badge, url }: { title: string; who: string; badge?: string; url: string }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    try {
      navigator.clipboard?.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  return (
    <div className="border border-ivory-300 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2.5">
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-1.5 font-display text-[16px] font-semibold text-navy-950 transition-colors hover:text-navy-700"
        >
          {title}
          <ArrowUpRight size={15} className="text-charcoal-600/50 transition-colors group-hover:text-navy-700" />
        </a>
        {badge && (
          <span className="border border-brass-500/40 bg-brass-500/10 px-2.5 py-1 font-label text-[10.5px] font-semibold uppercase tracking-[0.04em] text-brass-500">
            {badge}
          </span>
        )}
      </div>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-charcoal-600">{who}</p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="flex-1 break-all border border-ivory-300 bg-ivory-200/40 px-3 py-2.5 text-[12.5px] text-charcoal-700 transition-colors hover:border-navy-800/30 hover:bg-ivory-200/70"
        >
          {url}
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className="btn-noble inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 bg-navy-900 px-4 text-[13px] font-medium text-ivory-100 transition-colors hover:bg-navy-800"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "복사됨" : "복사"}
        </button>
      </div>
    </div>
  );
}

export default function LinkList() {
  return (
    <div className="mt-8 grid gap-4">
      {links.map((l) => (
        <LinkRow key={l.url} {...l} />
      ))}
    </div>
  );
}
