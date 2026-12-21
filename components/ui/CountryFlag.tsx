import {
  AE,
  BE,
  DE,
  DK,
  ES,
  FR,
  GB,
  HK,
  IT,
  NL,
  US,
  type FlagComponent,
} from "country-flag-icons/react/3x2";
import type { CountryCode } from "@/data/site-content";

interface CountryFlagProps {
  code: CountryCode;
  className?: string;
}

const FLAG_COMPONENTS: Record<CountryCode, FlagComponent> = {
  US,
  GB,
  AE,
  HK,
  BE,
  NL,
  DE,
  ES,
  IT,
  DK,
  FR,
};

export function CountryFlag({ code, className = "w-flag-w h-flag-h" }: CountryFlagProps) {
  const Flag = FLAG_COMPONENTS[code];
  
  return (
    <Flag
      aria-hidden="true"
      className={`${className} rounded-xs border border-hairline shrink-0 object-cover`}
    />
  );
}
