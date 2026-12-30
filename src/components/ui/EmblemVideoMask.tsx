import type { CSSProperties } from "react";
import Image from "next/image";
import hero4kImage from "../../../public/images/hero-4k.jpg";

const MASK_IMAGE_STYLE: CSSProperties = {
  maskImage: "url('/images/pathvision-full-mask.png')",
  WebkitMaskImage: "url('/images/pathvision-full-mask.png')",
};

export function EmblemVideoMask() {
  return (
    <div className="relative h-full w-full">
      <div
        style={MASK_IMAGE_STYLE}
        className="relative mx-auto aspect-[1929/1083] w-full max-w-[360px] overflow-hidden bg-[#181818] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] [-webkit-mask-position:center] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:contain] sm:max-w-[540px] lg:aspect-auto lg:h-full lg:max-w-none lg:[mask-position:left_center] lg:[mask-size:cover] lg:[-webkit-mask-position:left_center] lg:[-webkit-mask-size:cover]"
      >
        <Image
          src={hero4kImage}
          alt="PathVision Innovations 4K R&D engineering visual masked within the PathVision logo"
          fill
          preload
          fetchPriority="high"
          quality={95}
          sizes="100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
