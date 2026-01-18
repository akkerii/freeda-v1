"use client";

import { useState, useEffect, useRef } from "react";
import type { DocumentFeaturesSlice } from "@/prismicio-types";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type DocumentFeaturesProps = SliceComponentProps<DocumentFeaturesSlice>;

const DocumentFeatures = ({ slice }: DocumentFeaturesProps) => {
  // Track the selected feature index (null means show the main feature)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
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

  // Calculate total number of features (main + items)
  const totalFeatures = 1 + (slice.items?.length || 0);
  // Calculate the actual index (0 for main, 1+ for items)
  const actualIndex = selectedIndex === null ? 0 : selectedIndex + 1;

  // Calculate gradient position based on selected index
  const gradientPosition = (actualIndex / (totalFeatures - 1)) * 100;

  // Get the currently active feature data
  const primary = slice.primary as any;
  const items = slice.items as any[];
  const activeFeature = selectedIndex !== null
    ? items[selectedIndex]
    : {
        feature_title: primary.main_feature_title,
        feature_description: primary.main_feature_description,
        feature_image: primary.left_section_image,
      };

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-white py-16 md:py-24"
    >
      <div className="relative z-10 max-w-[1250px] mx-auto px-5 md:px-6">
        {/* Header */}
        <div className="flex flex-col items-center gap-6 md:gap-8 mb-12 md:mb-16">
          {primary.title && (
            <h2
              className={`font-trap text-2xl sm:text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.1] text-black text-center max-w-[884px] m-0 whitespace-pre-line transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {primary.title}
            </h2>
          )}
          {primary.description && (
            <div
              className={`text-sm sm:text-base md:text-lg text-black/65 leading-[1.45] tracking-[-0.09px] text-center max-w-[705px] [&_p]:m-0 transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <PrismicRichText field={primary.description} />
            </div>
          )}
        </div>

        {/* Two Column Layout */}
        <div className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-12">
          {/* Left - Image Section */}
          <div
            className={`w-full lg:w-[52%] flex-shrink-0 overflow-hidden rounded-[16px] shadow-[0_4px_40px_rgba(0,0,0,0.06)] transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            {activeFeature.feature_image?.url && (
              <PrismicNextImage
                field={activeFeature.feature_image}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.01]"
                fallbackAlt=""
              />
            )}
          </div>

          {/* Vertical Red Line with Dynamic Gradient */}
          <div
            className={`hidden lg:flex flex-shrink-0 w-[3px] self-stretch relative transition-all duration-700 delay-300 rounded-full overflow-hidden ${
              isVisible ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"
            }`}
            style={{ transformOrigin: "top" }}
          >
            <div className="absolute inset-0 bg-black/5" />
            <div
              className="absolute inset-0 transition-all duration-500 ease-in-out"
              style={{
                background: `linear-gradient(to bottom,
                  rgba(240, 44, 44, 0.1) 0%,
                  rgba(240, 44, 44, 1) ${gradientPosition}%,
                  rgba(240, 44, 44, 0.1) 100%)`
              }}
            />
          </div>

          {/* Right - Content */}
          <div
            className={`w-full lg:flex-1 flex flex-col gap-4 lg:gap-6 justify-center transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            {/* Main Feature - Clickable */}
            <div
              className={`flex flex-col gap-3 p-5 rounded-[12px] transition-all duration-300 cursor-pointer ${
                selectedIndex === null ? "bg-black/[0.03]" : "hover:bg-black/[0.02]"
              }`}
              onClick={() => setSelectedIndex(null)}
            >
              {primary.main_feature_title && (
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full transition-all duration-300 ${selectedIndex === null ? "bg-[#F02C2C] scale-100" : "bg-black/20 scale-75"}`} />
                  <h3
                    className={`font-trap text-xl sm:text-2xl md:text-[28px] font-semibold leading-[1.2] tracking-[-0.5px] m-0 transition-colors duration-300 ${
                      selectedIndex === null ? "text-black" : "text-black/40"
                    }`}
                  >
                    {primary.main_feature_title}
                  </h3>
                </div>
              )}
              {selectedIndex === null && primary.main_feature_description && (
                <div className="text-base md:text-lg text-black/55 leading-[160%] [&_p]:m-0 pl-5 animate-fadeIn">
                  <PrismicRichText field={primary.main_feature_description} />
                </div>
              )}
            </div>

            {/* Secondary Features - Clickable */}
            {items.map((item: any, index: number) => (
              <div
                key={index}
                className={`flex flex-col gap-3 p-5 rounded-[12px] transition-all duration-300 cursor-pointer ${
                  selectedIndex === index ? "bg-black/[0.03]" : "hover:bg-black/[0.02]"
                }`}
                onClick={() => setSelectedIndex(index)}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full transition-all duration-300 ${selectedIndex === index ? "bg-[#F02C2C] scale-100" : "bg-black/20 scale-75"}`} />
                  <h3
                    className={`font-trap text-xl sm:text-2xl md:text-[28px] font-semibold leading-[1.2] tracking-[-0.5px] m-0 transition-colors duration-300 ${
                      selectedIndex === index ? "text-black" : "text-black/40"
                    }`}
                  >
                    {item.feature_title}
                  </h3>
                </div>
                {selectedIndex === index && item.feature_description && (
                  <div className="text-base md:text-lg text-black/55 leading-[160%] [&_p]:m-0 pl-5 animate-fadeIn">
                    <PrismicRichText field={item.feature_description} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DocumentFeatures;
