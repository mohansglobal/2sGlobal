import {
  AE,
  DE,
  DK,
  GB,
  HK,
  IT,
  NL,
  US,
  type FlagComponent,
} from "country-flag-icons/react/3x2";
import {
  AE as AE1x1,
  DE as DE1x1,
  DK as DK1x1,
  GB as GB1x1,
  HK as HK1x1,
  IT as IT1x1,
  NL as NL1x1,
  US as US1x1,
} from "country-flag-icons/react/1x1";
import type { CountryCode } from "@/data/site-content";

interface CountryFlagProps {
  code: CountryCode;
  className?: string;
  shape?: "rect" | "circle";
  title?: string;
}

const RECT_FLAG_COMPONENTS: Record<CountryCode, FlagComponent> = {
  US,
  GB,
  AE,
  HK,
  NL,
  DE,
  IT,
  DK,
};

const SQUARE_FLAG_COMPONENTS: Record<CountryCode, FlagComponent> = {
  US: US1x1,
  GB: GB1x1,
  AE: AE1x1,
  HK: HK1x1,
  NL: NL1x1,
  DE: DE1x1,
  IT: IT1x1,
  DK: DK1x1,
};

export function CountryFlag({
  code,
  className,
  shape = "rect",
  title,
}: CountryFlagProps) {
  if (shape === "circle") {
    const SquareFlag = SQUARE_FLAG_COMPONENTS[code];
    return (
      <span
        title={title}
        className={`inline-flex items-center justify-center rounded-full overflow-hidden ring-2 ring-canvas bg-surface-card shrink-0 ${
          className ?? "w-[24px] h-[24px]"
        }`}
      >
        <SquareFlag aria-hidden="true" className="w-full h-full object-cover" />
      </span>
    );
  }

  const Flag = RECT_FLAG_COMPONENTS[code];
  return (
    <Flag
      aria-hidden="true"
      className={`${className ?? "w-flag-w h-flag-h"} rounded-xs border border-hairline shrink-0 object-cover`}
    />
  );
}
