import Link from "next/link";
import { Zap, FileSearch, Wrench } from "lucide-react";

// 실제로 보장 가능한 사실만 담은 신뢰 요소입니다. 환불은 결제(입금) 확인 즉시
// 제작이 시작되어 불가하므로(정책 페이지 참조) 여기에 절대 포함하지 않습니다.
const points = [
  { icon: Zap, label: "결제 후 PDF 즉시 발송" },
  { icon: FileSearch, label: "구매 전 무료 샘플로 미리 확인" },
  { icon: Wrench, label: "저희 측 오류 확인 시 최대 2회 무료 수정" },
];

export default function TrustStrip() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-navy-800/10 py-3.5 text-[12px] text-charcoal-600">
      {points.map((p, i) => (
        <span key={p.label} className="inline-flex items-center gap-4">
          {i > 0 && <span className="hidden h-4 w-px bg-navy-800/12 sm:inline-block" />}
          <span className="inline-flex items-center gap-1.5">
            <p.icon size={13} className="text-brass-500" />
            {p.label}
          </span>
        </span>
      ))}
      <Link href="/reviews" className="ml-auto inline-flex items-center gap-1 font-medium text-navy-900 underline decoration-brass-500/50 decoration-2 underline-offset-4 hover:decoration-brass-500">
        실제 후기 더 보기 →
      </Link>
    </div>
  );
}
