interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  subheading?: string;
  headingId?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}

export function SectionHeader({
  eyebrow,
  heading,
  subheading,
  headingId,
  align = "left",
  tone = "dark",
}: SectionHeaderProps) {
  const isCentered = align === "center";
  const isLight = tone === "light";

  return (
    <div className={isCentered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <div
        className={`inline-flex items-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase ${
          isLight ? "text-[#5C493E]" : "text-[#D9CBB8]"
        } ${isCentered ? "justify-center" : ""}`}
      >
        <span
          className={`h-px w-6 ${isLight ? "bg-[#5C493E]" : "bg-[#D9CBB8]"}`}
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
      </div>
      <h2
        id={headingId}
        className={`mt-4 font-[family-name:var(--font-cormorant)] text-3xl leading-[1.14] font-medium tracking-[-0.02em] sm:text-4xl md:text-[2.75rem] lg:text-[3.25rem] lg:leading-[1.08] ${
          isLight ? "text-[#1C1410]" : "text-[#F5EFE6]"
        }`}
      >
        {heading}
      </h2>
      {subheading && (
        <p
          className={`mt-4 text-sm leading-relaxed sm:text-base lg:text-lg ${
            isLight ? "text-[#5C493E]" : "text-[#CBBBA8]"
          }`}
        >
          {subheading}
        </p>
      )}
    </div>
  );
}
