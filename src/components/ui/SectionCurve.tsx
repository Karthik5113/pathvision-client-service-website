interface SectionCurveProps {
  fill: "#F5EFE6" | "#1C1410";
  position?: "top" | "bottom";
  variant?: "a" | "b";
}

export function SectionCurve({
  fill,
  position = "top",
  variant = "a",
}: SectionCurveProps) {
  const path =
    variant === "a"
      ? "M0,48 C320,120 560,0 920,64 C1180,110 1330,86 1440,36 L1440,120 L0,120 Z"
      : "M0,64 C280,8 620,116 980,44 C1210,-2 1340,32 1440,72 L1440,120 L0,120 Z";

  const posClass =
    position === "top"
      ? "-top-12 sm:-top-16 lg:-top-20"
      : "-bottom-px";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute right-0 left-0 z-10 w-full overflow-hidden leading-none ${posClass}`}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-12 w-full sm:h-16 lg:h-20"
      >
        <path d={path} fill={fill} />
      </svg>
    </div>
  );
}
