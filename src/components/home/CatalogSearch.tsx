"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, MessageCircle } from "lucide-react";
import { products, trackLabels } from "@/data/products";
import { siteConfig } from "@/data/site";

const MAX_RESULTS = 8;

export default function CatalogSearch() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) return [];
    return products
      .filter((p) => `${p.titleKo} ${p.title} ${p.examOrCurriculum} ${p.subject}`.toLowerCase().includes(q))
      .slice(0, MAX_RESULTS);
  }, [q]);

  return (
    <div className="mx-auto mt-8 max-w-xl">
      <div className="relative">
        <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-600/50" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`${products.length}개 교재 중 교재명·시험명·과목으로 검색`}
          className="w-full border border-navy-800/20 bg-ivory-100 py-3.5 pl-11 pr-4 text-[14px] text-charcoal-900 shadow-soft outline-none focus:border-navy-800/50"
        />
      </div>

      {q && (
        <div className="mt-3 border border-navy-800/12 bg-ivory-100 text-left shadow-card">
          {results.length > 0 ? (
            <>
              <ul className="divide-y divide-navy-800/8">
                {results.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/books/${p.id}`}
                      className="flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-ivory-200/40"
                    >
                      <span>
                        <span className="block text-[13.5px] font-medium text-navy-950">{p.titleKo}</span>
                        <span className="mt-0.5 block font-label text-[10px] uppercase tracking-[0.08em] text-brass-500">
                          {trackLabels[p.track]} · {p.subject}
                        </span>
                      </span>
                      <ArrowRight size={14} className="shrink-0 text-navy-800/40" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={`/books?q=${encodeURIComponent(query.trim())}`}
                className="flex items-center justify-center gap-1.5 border-t border-navy-800/10 bg-ivory-200/30 py-3 text-[12.5px] font-medium text-navy-900 transition-colors hover:bg-ivory-200/60"
              >
                전체 결과 보기
                <ArrowRight size={13} />
              </Link>
            </>
          ) : (
            <div className="px-5 py-5 text-center">
              <p className="text-[13px] text-charcoal-600">
                &ldquo;{query.trim()}&rdquo;와 일치하는 교재를 찾지 못했습니다.
              </p>
              <a
                href={siteConfig.kakaoChannelUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-navy-900 underline decoration-brass-500/50 decoration-2 underline-offset-4 hover:decoration-brass-500"
              >
                <MessageCircle size={13} />
                카카오톡으로 제작 가능 여부 문의하기
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
