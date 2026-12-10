"use client";

import { useState } from "react";

interface GradeSubjects {
  grade: string;
  subjects: { subject: string; topics: string[] }[];
}

export default function GradeSubjectExplorer({ gradeSubjects }: { gradeSubjects: GradeSubjects[] }) {
  const [active, setActive] = useState(0);
  const current = gradeSubjects[active];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {gradeSubjects.map((g, i) => (
          <button
            key={g.grade}
            type="button"
            onClick={() => setActive(i)}
            className={`btn-noble min-w-[52px] border px-3 py-2 text-[13px] font-medium transition-colors ${
              i === active
                ? "border-navy-900 bg-navy-900 text-ivory-100"
                : "border-navy-800/20 bg-ivory-100 text-navy-900 hover:border-navy-800/40"
            }`}
          >
            {g.grade}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {current.subjects.map((s) => (
          <div key={s.subject} className="border border-navy-800/12 bg-ivory-100 p-5 shadow-card">
            <p className="font-label text-[10.5px] uppercase tracking-[0.12em] text-brass-500">{s.subject}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-charcoal-700">{s.topics.join(" · ")}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[12px] leading-relaxed text-charcoal-600/80">
        위 내용은 해당 학년에서 일반적으로 다루는 과목·단원입니다. 실제 교재는 학년이 아니라 학생의 현재
        진도와 수준에 맞춰 구성됩니다.
      </p>
    </div>
  );
}
