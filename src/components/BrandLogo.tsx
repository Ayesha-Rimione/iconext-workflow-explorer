import React from "react";

interface BrandLogoProps {
  variant?: "navbar" | "footer";
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = "navbar",
  className = "",
}) => {
  const heightClasses =
    variant === "navbar"
      ? "h-7 sm:h-8 w-auto"
      : "h-9 sm:h-10 w-auto";

  return (
    <span
      className={`inline-flex items-center justify-center rounded-[5px] bg-[#FFFFFF] border border-[#E7E2D9] dark:border-[#383838] px-2.5 py-1 shadow-xs transition-colors shrink-0 ${className}`}
    >
      <img
        src="/assets/iconext-logo.webp"
        alt="ICONEXT"
        width={738}
        height={255}
        decoding="async"
        className={`${heightClasses} object-contain select-none block`}
      />
    </span>
  );
};
