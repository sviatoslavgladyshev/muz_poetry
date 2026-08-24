import { publicAssetPath } from "@/lib/utils";

export function BrandMark({ className = "" }: { className?: string }) {
  const source = publicAssetPath("/images/brand-mark.png");

  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        filter:
          "drop-shadow(0.65px 0 currentColor) drop-shadow(-0.65px 0 currentColor) drop-shadow(0 0.65px currentColor) drop-shadow(0 -0.65px currentColor)",
        WebkitMaskImage: `url(${source})`,
        maskImage: `url(${source})`,
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  );
}
