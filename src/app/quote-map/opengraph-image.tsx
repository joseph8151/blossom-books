import { renderQuoteOgImage } from "@/lib/ogTemplate";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderQuoteOgImage({
    eyebrow: "MAP Growth Prep",
    title: "MAP Growth 구성·가격 안내",
    subtitle: "영어·수학 개별 구매 또는 콤보 구매(100P/200P/300P)",
  });
}
