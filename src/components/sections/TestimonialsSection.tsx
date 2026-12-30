import { Quote } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TESTIMONIALS_CONTENT } from "@/data/homepage";

/**
 * Renders verified partner testimonials when entries exist in TESTIMONIALS_CONTENT.items.
 * Hidden automatically when no verified testimonials are available.
 */
export function TestimonialsSection() {
  if (TESTIMONIALS_CONTENT.items.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-b border-[#303030] bg-[#080808] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={TESTIMONIALS_CONTENT.eyebrow}
            heading={TESTIMONIALS_CONTENT.heading}
            headingId="testimonials-heading"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS_CONTENT.items.map((testimonial, index) => (
            <Reveal key={testimonial.id} delay={index * 0.06} className="flex">
              <article className="flex w-full flex-col justify-between border border-[#303030] bg-[#181818] p-7">
                <div>
                  <Quote
                    className="h-6 w-6 text-[#D4AF37]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <blockquote className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                </div>

                <footer className="mt-6 border-t border-[#303030] pt-4">
                  <p className="text-sm font-semibold text-white">
                    {testimonial.author}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A3A3A3]">
                    {testimonial.role}, {testimonial.organization}
                  </p>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
