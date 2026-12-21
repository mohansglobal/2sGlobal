import { AE, BD, GB, HK, IN, US, type FlagComponent } from "country-flag-icons/react/3x2";
import type { CountryCode } from "@/data/site-content";

interface CountryFlagProps {
  code: CountryCode;
  className?: string;
}

const FLAG_COMPONENTS: Record<CountryCode, FlagComponent> = {
  US,
  GB,
  IN,
  AE,
  HK,
  BD,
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
