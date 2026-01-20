"use client";

import { useState, useEffect, useRef } from "react";
import type { Content } from "@prismicio/client";
import { isFilled } from "@prismicio/client";
import { SliceComponentProps, PrismicRichText } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type TestimonialsProps = SliceComponentProps<Content.TestimonialsSlice>;

// Extract YouTube video ID from URL
const getYouTubeVideoId = (url: string | null | undefined): string | null => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
};

const Testimonials = ({ slice }: TestimonialsProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const primary = slice.primary;
  const items = slice.items || [];
  const activeItem = items[activeIndex];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Logo animation
      gsap.fromTo(
        ".testimonial-logo",
        { opacity: 0, y: 20, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // Quote animation
      gsap.fromTo(
        ".testimonial-quote",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // Author animation
      gsap.fromTo(
        ".testimonial-author",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // Logos row animation
      gsap.fromTo(
        ".testimonial-company",
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Handle clicking on company logo
  const handleCompanyClick = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
  };

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-white py-24 md:py-32"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="mb-12">
          <span className="text-[11px] text-black/30 uppercase tracking-[0.2em] font-medium block mb-5">
            Testimonials
          </span>
          <h2 className="text-2xl md:text-3xl font-trap font-semibold text-[#0a0a0a]">
            {primary.title || "What our clients say"}
          </h2>
        </div>

        {/* Main testimonial content */}
        {activeItem && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-16">
            {/* Left - Quote */}
            <div className="lg:col-span-7">
              {/* Company Logo Badge */}
              {isFilled.image(activeItem.company_logo) && (
                <div className="testimonial-logo opacity-0 mb-8">
                  <PrismicNextImage
                    field={activeItem.company_logo}
                    className="h-8 md:h-10 w-auto object-contain"
                    fallbackAlt=""
                  />
                </div>
              )}

              {/* Quote */}
              {isFilled.richText(activeItem.quote) && (
                <blockquote className="testimonial-quote opacity-0 text-xl md:text-2xl lg:text-[1.75rem] text-[#0a0a0a] leading-[1.4] mb-10 [&_p]:m-0">
                  <span className="text-[#E63946] text-4xl leading-none">"</span>
                  <PrismicRichText field={activeItem.quote} />
                </blockquote>
              )}

              {/* Author */}
              <div className="testimonial-author opacity-0 flex items-center gap-4">
                {isFilled.image(activeItem.author_image) && (
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#E63946]/20">
                    <PrismicNextImage
                      field={activeItem.author_image}
                      className="w-full h-full object-cover"
                      fallbackAlt=""
                    />
                  </div>
                )}
                <div>
                  {activeItem.author_name && (
                    <p className="font-trap text-base font-semibold text-[#0a0a0a]">
                      {activeItem.author_name}
                    </p>
                  )}
                  {activeItem.author_title && (
                    <p className="text-sm text-black/40">
                      {activeItem.author_title}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Right - YouTube Video or Visual */}
            <div className="lg:col-span-5">
              {(() => {
                const videoId = getYouTubeVideoId(activeItem.youtube_url);
                if (videoId) {
                  return (
                    <div className="aspect-video rounded-2xl overflow-hidden bg-[#0a0a0a] shadow-xl">
                      <iframe
                        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
                        title="Customer Testimonial Video"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    </div>
                  );
                }
                return (
                  <div className="aspect-square rounded-2xl overflow-hidden bg-[#f5f5f5] flex items-center justify-center p-12">
                    {isFilled.image(primary.featured_logo) ? (
                      <PrismicNextImage
                        field={primary.featured_logo}
                        className="max-w-full max-h-full object-contain"
                        fallbackAlt=""
                      />
                    ) : isFilled.image(activeItem.company_logo) ? (
                      <PrismicNextImage
                        field={activeItem.company_logo}
                        className="max-w-[200px] max-h-[80px] object-contain grayscale opacity-30"
                        fallbackAlt=""
                      />
                    ) : (
                      <div className="text-6xl font-trap font-bold text-black/10">
                        "
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* Company logos row - clickable to switch testimonials */}
        {items.length > 1 && (
          <div className="pt-10 border-t border-black/[0.06]">
            <p className="text-[10px] text-black/30 uppercase tracking-[0.2em] font-medium mb-6">
              More testimonials from
            </p>
            <div className="flex flex-wrap items-center gap-8 md:gap-12">
              {items.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleCompanyClick(index)}
                  className={`testimonial-company opacity-0 transition-all duration-300 ${
                    activeIndex === index
                      ? "opacity-100 scale-105"
                      : "opacity-50 hover:opacity-80 grayscale hover:grayscale-0"
                  }`}
                >
                  {isFilled.image(item.company_logo) ? (
                    <PrismicNextImage
                      field={item.company_logo}
                      className="h-6 md:h-8 w-auto object-contain"
                      fallbackAlt=""
                    />
                  ) : (
                    <span className="text-sm font-medium text-black/50">
                      {item.author_name || `Company ${index + 1}`}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
