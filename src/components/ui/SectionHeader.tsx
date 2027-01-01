interface SectionHeaderProps {
  eyebrow: string;
  heading?: string;
  subheading?: string;
  headingId?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}

export function SectionHeader({
  eyebrow,
  headingId,
  align = "left",
  tone = "dark",
}: SectionHeaderProps) {
  const isCentered = align === "center";
  const isLight = tone === "light";

  return (
    <div className={isCentered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2
        id={headingId}
        className={`font-[family-name:var(--font-cormorant)] text-3xl leading-[1.14] font-medium tracking-[0.02em] uppercase sm:text-4xl md:text-[2.75rem] lg:text-[3.25rem] lg:leading-[1.08] ${
          isLight ? "text-[#1C1410]" : "text-[#F5EFE6]"
        }`}
      >
        {eyebrow}
      </h2>
    </div>
  );
}
