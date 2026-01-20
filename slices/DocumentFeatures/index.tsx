"use client";

import { useState, useEffect, useRef } from "react";
import type { DocumentFeaturesSlice } from "@/prismicio-types";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";
import { isFilled } from "@prismicio/client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type DocumentFeaturesProps = SliceComponentProps<DocumentFeaturesSlice>;

const DocumentFeatures = ({ slice }: DocumentFeaturesProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const primary = slice.primary;
  const items = slice.items || [];

  // Get current active item
  const activeItem = items[activeIndex];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        ".df-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // Tabs animation
      gsap.fromTo(
        ".df-tab",
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // Image animation
      gsap.fromTo(
        ".df-image",
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate image change
  const handleTabClick = (index: number) => {
    if (index === activeIndex) return;

    // Animate out
    gsap.to(imageRef.current, {
      opacity: 0,
      scale: 0.98,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => {
        setActiveIndex(index);
        // Animate in
        gsap.to(imageRef.current, {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: "power3.out",
        });
      },
    });
  };

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-white py-24 md:py-32"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="df-header opacity-0 mb-16">
          <span className="text-[11px] text-black/30 uppercase tracking-[0.2em] font-medium block mb-5">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-trap font-semibold text-[#0a0a0a] leading-[1.15] max-w-[600px]">
            {primary.title || "You Bring the Vision, We Bring the Verification."}
          </h2>
          {isFilled.richText(primary.description) && (
            <div className="mt-5 text-base md:text-lg text-black/50 leading-relaxed max-w-[550px] [&_p]:m-0">
              <PrismicRichText field={primary.description} />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left - Tabs/Items List */}
          <div className="lg:col-span-5">
            <div className="space-y-2">
              {items.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleTabClick(index)}
                  className={`df-tab opacity-0 w-full text-left p-5 rounded-lg transition-all duration-300 group ${
                    activeIndex === index
                      ? "bg-[#0a0a0a] text-white"
                      : "bg-[#f5f5f5] hover:bg-[#ebebeb] text-[#0a0a0a]"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Number indicator */}
                    <span
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                        activeIndex === index
                          ? "bg-[#E63946] text-white"
                          : "bg-black/10 text-black/50 group-hover:bg-black/20"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="flex-1 min-w-0">
                      <h3
                        className={`font-trap font-semibold text-base md:text-lg mb-1 transition-colors ${
                          activeIndex === index ? "text-white" : "text-[#0a0a0a]"
                        }`}
                      >
                        {item.feature_title}
                      </h3>

                      {/* Show description only for active item */}
                      {activeIndex === index && isFilled.richText(item.feature_description) && (
                        <div className="text-sm text-white/70 leading-relaxed mt-2 [&_p]:m-0">
                          <PrismicRichText field={item.feature_description} />
                        </div>
                      )}
                    </div>

                    {/* Arrow indicator */}
                    <svg
                      className={`flex-shrink-0 w-5 h-5 transition-all ${
                        activeIndex === index
                          ? "text-white rotate-0"
                          : "text-black/30 -rotate-90 group-hover:text-black/50"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right - Image Display */}
          <div className="lg:col-span-7">
            <div
              ref={imageRef}
              className="df-image opacity-0 sticky top-24 aspect-[4/3] rounded-xl overflow-hidden bg-[#f5f5f5]"
            >
              {activeItem && isFilled.image(activeItem.feature_image) ? (
                <PrismicNextImage
                  field={activeItem.feature_image}
                  className="w-full h-full object-cover"
                  fallbackAlt=""
                />
              ) : primary.left_section_image && isFilled.image(primary.left_section_image) ? (
                <PrismicNextImage
                  field={primary.left_section_image}
                  className="w-full h-full object-cover"
                  fallbackAlt=""
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                  <div className="text-black/20 text-sm uppercase tracking-wider">Feature Preview</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DocumentFeatures;
