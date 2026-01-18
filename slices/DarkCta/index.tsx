"use client";

import { useEffect, useRef, useState } from "react";
import type { DarkCtaSlice } from "@/prismicio-types";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";

export type DarkCtaProps = SliceComponentProps<DarkCtaSlice>;

const DarkCta = ({ slice }: DarkCtaProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-white py-8 md:py-12"
    >
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        {/* Rounded dark container */}
        <div className="relative bg-[#1a1a1a] rounded-[20px] md:rounded-[30px] overflow-hidden">
          {/* Content */}
          <div className="relative z-10 px-6 md:px-12 lg:px-20 py-16 md:py-24 lg:py-32">
            {/* Two Column Layout */}
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              {/* Left - Text Content */}
              <div className="flex flex-col gap-6 lg:gap-8 flex-1 max-w-[550px]">
                {/* Title */}
                {slice.primary.title && (
                  <h2
                    className={`font-trap text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[110%] tracking-[-0.02em] text-white m-0 transition-all duration-700 ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                  >
                    {slice.primary.title}
                  </h2>
                )}

                {/* Description */}
                {slice.primary.description && (
                  <div
                    className={`font-inter text-base md:text-lg lg:text-xl font-normal leading-[160%] text-white/60 [&_p]:m-0 transition-all duration-700 delay-100 ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                    }`}
                  >
                    <PrismicRichText field={slice.primary.description} />
                  </div>
                )}

                {/* Use Cases Tags */}
                {slice.items && slice.items.length > 0 && (
                  <div
                    className={`flex flex-wrap gap-3 transition-all duration-700 delay-200 ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                    }`}
                  >
                    {slice.items.map((item, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full font-mono text-sm text-white/80"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#F02C2C]" />
                        {item.use_case_label}
                      </span>
                    ))}
                  </div>
                )}

                {/* CTA Button */}
                {slice.primary.button_text && (
                  <div
                    className={`transition-all duration-700 delay-300 ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                    }`}
                  >
                    <PrismicNextLink
                      field={slice.primary.button_link}
                      className="inline-flex items-center justify-center px-7 py-4 bg-[#F02C2C] rounded-[10px] font-mono text-base md:text-[17px] font-medium leading-[110%] text-white no-underline hover:bg-[#e02525] hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-red-500/25"
                    >
                      {slice.primary.button_text}
                    </PrismicNextLink>
                  </div>
                )}
              </div>

              {/* Right - Image */}
              <div
                className={`flex-1 w-full max-w-[500px] transition-all duration-1000 delay-200 ${
                  isVisible ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-10 scale-95"
                }`}
              >
                {slice.primary.image?.url && (
                  <img
                    src={slice.primary.image.url}
                    alt={slice.primary.image.alt || ""}
                    className="w-full h-auto rounded-[16px] shadow-2xl"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DarkCta;
