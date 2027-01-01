import Image from "next/image";
import Link from "next/link";
import pathvisionLogo from "../../../public/images/pathvision-logo.png";

interface BrandLogoProps {
  href?: string;
  tone?: "default" | "light" | "dark";
}

export function BrandLogo({ href = "/", tone = "default" }: BrandLogoProps) {
  const aspectRatio = `${pathvisionLogo.width} / ${pathvisionLogo.height}`;

  return (
    <Link
      href={href}
      className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
      aria-label="PathVision Innovations Home"
    >
      {tone === "default" ? (
        <Image
          src={pathvisionLogo}
          alt="PathVision Innovations"
          preload
          className="h-9 w-auto object-contain sm:h-10"
        />
      ) : (
        <span
          role="img"
          aria-label="PathVision Innovations"
          style={{
            aspectRatio,
            WebkitMaskImage: `url(${pathvisionLogo.src})`,
            maskImage: `url(${pathvisionLogo.src})`,
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskSize: "contain",
            maskSize: "contain",
            WebkitMaskPosition: "left center",
            maskPosition: "left center",
          }}
          className={`block h-9 w-auto transition-colors duration-300 sm:h-10 ${
            tone === "dark" ? "bg-[#1C1410]" : "bg-[#F5EFE6]"
          }`}
        />
      )}
    </Link>
  );
}
