"use client";

import Image from "next/image";

/** Public asset — PNG with transparency (regenerate: `node scripts/make-logo-png.cjs`). */
export const LOGO_PATH = "/edutaxa-logo.png" as const;

type BrandLogoProps = {
  variant?: "header" | "footer";
  className?: string;
  priority?: boolean;
};

export function BrandLogo({
  variant = "header",
  className = "",
  priority = false,
}: BrandLogoProps) {
  const isFooter = variant === "footer";
  return (
    <Image
      src={LOGO_PATH}
      alt="EduTexa"
      width={560}
      height={160}
      priority={priority}
      sizes="(max-width: 640px) 320px, (max-width: 1024px) 400px, 480px"
      className={`w-auto object-contain object-left ${
        isFooter
          ? "h-16 max-h-[6.25rem] max-w-[min(400px,92vw)] opacity-95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)] sm:h-[4.75rem] sm:max-h-[7rem]"
          : "h-[4.5rem] max-h-[6rem] max-w-[min(440px,88vw)] sm:h-[5.25rem] sm:max-h-[6.5rem] sm:max-w-[min(480px,50vw)] lg:h-[5.75rem] lg:max-h-[7rem] lg:max-w-[min(520px,36vw)]"
      } ${className}`.trim()}
    />
  );
}
