import { renderQuoteOgImage } from "@/lib/ogTemplate";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderQuoteOgImage({
    eyebrow: "AR Level Reading",
    title: "AR 레벨 리딩 구성·가격 안내",
    subtitle: "ATOS 레벨별 리딩 + 챕터북 스타일 + 어휘 연습",
  });
}
