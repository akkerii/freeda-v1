"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";

export type WorkingWithFreedaProps =
  SliceComponentProps<Content.WorkingWithFreedaSlice>;

const WorkingWithFreeda = ({ slice }: WorkingWithFreedaProps) => {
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
      { threshold: 0.2 }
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
        {/* Two Column Layout with overlap effect */}
        <div className="flex flex-col lg:flex-row items-stretch rounded-[20px] md:rounded-[30px] overflow-hidden min-h-[500px] md:min-h-[600px]">
          {/* Left - Image/Video */}
          <div
            className={`relative w-full lg:w-[55%] h-[300px] sm:h-[400px] lg:h-auto transition-all duration-700 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          >
            {slice.primary.background_image?.url ? (
              <img
                src={slice.primary.background_image.url}
                alt={slice.primary.background_image.alt || ""}
                className="w-full h-full object-cover"
              />
            ) : (
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="/videos/working-with-freeda.mp4" type="video/mp4" />
              </video>
            )}
          </div>

          {/* Right - Content */}
          <div
            className={`relative w-full lg:w-[45%] bg-[#1a1a1a] p-8 md:p-12 lg:p-16 flex flex-col justify-center transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            {/* Red accent */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-20 bg-[#F02C2C] rounded-r-full hidden lg:block" />

            {/* Content */}
            <div className="flex flex-col gap-6 lg:gap-8">
              {/* Title */}
              <h2
                className={`font-trap font-semibold leading-[110%] text-3xl sm:text-4xl md:text-5xl lg:text-[52px] text-white m-0 transition-all duration-700 delay-300 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                Working
                <br />
                with Freeda
              </h2>

              {/* Description */}
              <p
                className={`font-inter font-normal text-base md:text-lg lg:text-xl text-white/60 leading-[160%] m-0 max-w-[450px] transition-all duration-700 delay-400 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                {slice.primary.description ||
                  "Freeda is designed for teams dealing with complex projects, multiple stakeholders and regulatory constraints. We don't just deliver analyses. We help structure how risk is managed at the design stage."}
              </p>

              {/* CTA Button */}
              {slice.primary.button_text && (
                <div
                  className={`transition-all duration-700 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                  style={{ transitionDelay: "500ms" }}
                >
                  <PrismicNextLink
                    field={slice.primary.button_link}
                    className="inline-flex items-center justify-center px-6 py-4 bg-[#F02C2C] rounded-[10px] font-mono text-base md:text-[17px] leading-[110%] text-white no-underline hover:bg-[#e02525] hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-red-500/25"
                  >
                    {slice.primary.button_text}
                  </PrismicNextLink>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkingWithFreeda;
