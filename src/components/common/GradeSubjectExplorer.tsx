"use client";

import { useState } from "react";

interface GradeSubjects {
  grade: string;
  subjects: { subject: string; topics: string[]; detail: string }[];
}

export default function GradeSubjectExplorer({ gradeSubjects }: { gradeSubjects: GradeSubjects[] }) {
  const [activeGrade, setActiveGrade] = useState(0);
  const [activeSubject, setActiveSubject] = useState(0);
  const currentGrade = gradeSubjects[activeGrade];
  const currentSubject = currentGrade.subjects[activeSubject] ?? currentGrade.subjects[0];

  function selectGrade(i: number) {
    setActiveGrade(i);
    setActiveSubject(0);
  }

  return (
    <div>
      <p className="font-label text-[10.5px] uppercase tracking-[0.12em] text-navy-800/50">학년 선택</p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {gradeSubjects.map((g, i) => (
          <button
            key={g.grade}
            type="button"
            onClick={() => selectGrade(i)}
            className={`btn-noble min-w-[52px] border px-3 py-2 text-[13px] font-medium transition-colors ${
              i === activeGrade
                ? "border-navy-900 bg-navy-900 text-ivory-100"
                : "border-navy-800/20 bg-ivory-100 text-navy-900 hover:border-navy-800/40"
            }`}
          >
            {g.grade}
          </button>
        ))}
      </div>

      <p className="mt-7 font-label text-[10.5px] uppercase tracking-[0.12em] text-navy-800/50">과목 선택</p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {currentGrade.subjects.map((s, i) => (
          <button
            key={s.subject}
            type="button"
            onClick={() => setActiveSubject(i)}
            className={`btn-noble border px-3.5 py-2 font-label text-[11.5px] font-semibold uppercase tracking-[0.06em] transition-colors ${
              i === activeSubject
                ? "border-brass-500 bg-brass-500 text-navy-950"
                : "border-navy-800/15 bg-ivory-200/60 text-navy-800/80 hover:border-brass-500/50"
            }`}
          >
            {s.subject}
          </button>
        ))}
      </div>

      <div className="mt-6 border border-navy-800/12 bg-ivory-100 p-6 shadow-card">
        <p className="font-label text-[11px] uppercase tracking-[0.12em] text-brass-500">
          {currentGrade.grade} · {currentSubject.subject}
        </p>
        <p className="mt-3 text-[14px] leading-[1.9] text-charcoal-700">{currentSubject.detail}</p>
        <p className="mt-4 text-[12.5px] leading-relaxed text-charcoal-600/80">
          {currentSubject.topics.join(" · ")}
        </p>
      </div>

      <p className="mt-4 text-[12px] leading-relaxed text-charcoal-600/80">
        위 내용은 해당 학년에서 일반적으로 다루는 과목·단원입니다. 실제 교재는 학년이 아니라 학생의 현재
        진도와 수준에 맞춰 구성됩니다.
      </p>
    </div>
  );
}
