import Image from "next/image";
import Link from "next/link";
import brandLogoImg from "@/app/assets/icon.png";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "h-[50px] sm:h-[58px] w-auto object-contain" }: BrandLogoProps) {
  return (
    <Link
      href="/#home"
      aria-label="2S Global Technologies Home"
      className="inline-flex items-center shrink-0"
    >
      <Image
        src={brandLogoImg}
        alt="2S Global Technologies"
        loading="eager"
        className={className}
      />
    </Link>
  );
}
