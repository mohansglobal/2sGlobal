import Link from "next/link";

interface BrandLogoProps {
  label?: string;
}

export function BrandLogo({ label = "2S Global Technologies" }: BrandLogoProps) {
  return (
    <Link href="/#home" className="flex items-center gap-sm shrink-0">
      <span className="w-brand-mark h-brand-mark rounded-sm bg-primary flex items-center justify-center font-code text-code text-on-primary">
        2S
      </span>
      <span className="font-title text-title-sm text-ink">{label}</span>
    </Link>
  );
}
