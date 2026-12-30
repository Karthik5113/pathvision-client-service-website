import Image from "next/image";
import Link from "next/link";
import pathvisionLogo from "../../../public/images/pathvision-logo.png";

interface BrandLogoProps {
  href?: string;
}

export function BrandLogo({ href = "/" }: BrandLogoProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
      aria-label="PathVision Innovations Home"
    >
      <Image
        src={pathvisionLogo}
        alt="PathVision Innovations"
        preload
        className="h-9 w-auto object-contain sm:h-10"
      />
    </Link>
  );
}
