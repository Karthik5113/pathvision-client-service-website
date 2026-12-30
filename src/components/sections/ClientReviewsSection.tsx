import { Quote } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionCurve } from "@/components/ui/SectionCurve";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StickyOverlapSection } from "@/components/ui/StickyOverlapSection";
import { CLIENT_REVIEWS_CONTENT } from "@/data/about";

export function ClientReviewsSection() {
  return (
    <StickyOverlapSection className="z-40">
      <section
        id="client-reviews"
        aria-labelledby="client-reviews-heading"
        className="relative bg-[#F5EFE6] pt-20 pb-28 text-[#1C1410] sm:pt-24 sm:pb-32 lg:pt-28"
      >
        <SectionCurve fill="#F5EFE6" variant="a" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow={CLIENT_REVIEWS_CONTENT.eyebrow}
              heading={CLIENT_REVIEWS_CONTENT.heading}
              subheading={CLIENT_REVIEWS_CONTENT.subheading}
              headingId="client-reviews-heading"
              tone="light"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CLIENT_REVIEWS_CONTENT.reviews.map((review, idx) => (
              <Reveal key={review.context} delay={idx * 0.14}>
                <article className="flex h-full flex-col justify-between border border-[#D6C7B4] bg-[#EAE0D2] p-8 transition-colors duration-300 hover:border-[#1C1410]">
                  <div>
                    <Quote
                      className="h-6 w-6 text-[#5C493E]/70"
                      aria-hidden="true"
                    />
                    <blockquote className="mt-5 text-base leading-relaxed text-[#47362D]">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-8 border-t border-[#D6C7B4] pt-5">
                    <p className="text-sm font-semibold text-[#1C1410]">
                      {review.author}
                    </p>
                    <p className="mt-0.5 text-xs tracking-wide text-[#5C493E]">
                      {review.context}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <SectionCurve fill="#1C1410" position="bottom" variant="b" />
      </section>
    </StickyOverlapSection>
  );
}
