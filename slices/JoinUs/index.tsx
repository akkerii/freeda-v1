// @ts-nocheck
"use client";

import { useEffect, useRef, useState } from "react";
import type { JoinUsSlice } from "@/prismicio-types";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";

export type JoinUsProps = SliceComponentProps<JoinUsSlice>;

const JoinUs = ({ slice }: JoinUsProps) => {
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
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="bg-white py-8 md:py-12"
    >
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        {/* Rounded container */}
        <div className="bg-[#FAFAFA] rounded-[20px] md:rounded-[30px] py-12 md:py-16 lg:py-20 px-6 md:px-10 lg:px-16">
          {/* Title */}
          {slice.primary.title && (
            <h2
              className={`font-trap text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-semibold leading-[1.2] tracking-[-0.96px] text-black text-center m-0 mb-8 md:mb-12 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {slice.primary.title}
            </h2>
          )}

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
            {/* Left Column - Image 1 */}
            <div
              className={`lg:col-span-7 transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
            >
              {slice.primary.image_1?.url && (
                <div className="w-full h-[300px] sm:h-[350px] md:h-[400px] rounded-[16px] overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.06)]">
                  <PrismicNextImage
                    field={slice.primary.image_1}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                    fallbackAlt=""
                  />
                </div>
              )}
            </div>

            {/* Right Column - Image 2 */}
            <div
              className={`lg:col-span-5 transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              }`}
            >
              {slice.primary.image_2?.url && (
                <div className="w-full h-[300px] sm:h-[350px] md:h-[400px] rounded-[16px] overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.06)]">
                  <PrismicNextImage
                    field={slice.primary.image_2}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                    fallbackAlt=""
                  />
                </div>
              )}
            </div>

            {/* Bottom Row - Text Card and Button */}
            <div
              className={`lg:col-span-7 transition-all duration-700 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              {/* Text Card */}
              {(slice.primary.card_title || slice.primary.card_description) && (
                <div className="relative w-full bg-white rounded-[16px] p-6 md:p-8 flex flex-col gap-4 shadow-[0_2px_20px_rgba(0,0,0,0.04)] transition-all duration-300 hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)]">
                  {/* Red accent line at top */}
                  <div className="absolute top-0 left-8 w-12 h-1 bg-[#F02C2C] rounded-b-full" />

                  {slice.primary.card_title && (
                    <div className="flex items-center gap-3 pt-2">
                      <div className="w-3 h-3 rounded-full bg-[#F02C2C]" />
                      <span className="font-trap text-xl sm:text-2xl md:text-[28px] font-semibold tracking-[-0.36px] text-black">
                        {slice.primary.card_title}
                      </span>
                    </div>
                  )}
                  {slice.primary.card_description && (
                    <p className="font-inter text-sm sm:text-base md:text-lg font-medium leading-[155%] tracking-[-0.09px] text-black/55 m-0">
                      {slice.primary.card_description}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* CTA Button */}
            <div
              className={`lg:col-span-5 flex items-center justify-end transition-all duration-700 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              {slice.primary.button_text && (
                <PrismicNextLink
                  field={slice.primary.button_link}
                  className="inline-flex items-center justify-center h-[54px] px-7 bg-[#F02C2C] text-white font-mono text-base md:text-lg rounded-[10px] hover:bg-[#e02525] hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-red-500/20"
                >
                  {slice.primary.button_text}
                </PrismicNextLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinUs;
