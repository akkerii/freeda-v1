"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@prismicio/client";
import { SliceComponentProps, PrismicRichText } from "@prismicio/react";
import { PrismicNextLink, PrismicNextImage } from "@prismicio/next";

export type HowItWorksProps = SliceComponentProps<Content.HowItWorksSlice>;

const HowItWorks = ({ slice }: HowItWorksProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState<boolean[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Stagger card animations
          slice.items.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards((prev) => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
            }, 150 + index * 100);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [slice.items]);

  // Detect layout based on number of items
  const isHorizontalLayout = slice.items.length === 3;
  const isGridLayout = slice.items.length === 4;

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="bg-white w-full py-8 md:py-12"
    >
      {/* Wrapper with rounded corners for grey background */}
      <div className={isHorizontalLayout ? "max-w-[1400px] mx-auto px-4 md:px-6" : "max-w-[1250px] mx-auto px-5 md:px-10"}>
        <div className={isHorizontalLayout ? "bg-[#F2F2F2] rounded-[20px] md:rounded-[30px] py-16 md:py-20 lg:py-24 px-6 md:px-12 lg:px-16" : ""}>
          <div className={`flex flex-col items-center ${isHorizontalLayout ? "gap-14 md:gap-16" : "gap-12 md:gap-16 lg:gap-20"}`}>
            {/* Header */}
            <div className="flex flex-col items-center gap-5 max-w-[900px]">
              {/* Title */}
              {slice.primary.title && (
                <h2
                  className={`font-trap text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-semibold leading-[110%] text-black text-center m-0 transition-all duration-700 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                >
                  {slice.primary.title}
                </h2>
              )}
              {/* Description */}
              {(slice.primary as any).description && (
                <p
                  className={`font-inter text-base md:text-lg lg:text-xl text-black/60 leading-[150%] tracking-[-0.01em] text-center m-0 max-w-[600px] transition-all duration-700 delay-100 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                >
                  {(slice.primary as any).description}
                </p>
              )}
            </div>

            {/* Cards - Dynamic Layout */}
            {isHorizontalLayout ? (
              // Horizontal Layout for 3 items with step numbers and connecting lines
              <div className="relative flex flex-col lg:flex-row items-stretch justify-center gap-6 lg:gap-4 w-full max-w-[1100px]">
                {/* Connecting line - desktop only */}
                <div className="hidden lg:block absolute top-[60px] left-[20%] right-[20%] h-[2px] bg-gradient-to-r from-transparent via-[#F02C2C]/30 to-transparent z-0" />

                {slice.items.map((item, index) => (
                  <article
                    key={index}
                    className={`relative flex flex-col items-center gap-6 w-full lg:flex-1 bg-white rounded-[16px] p-6 md:p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] transition-all duration-500 z-10 ${
                      visibleCards[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    }`}
                  >
                    {/* Step Number Badge */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#F02C2C] rounded-full flex items-center justify-center">
                      <span className="font-mono text-white text-sm font-bold">{index + 1}</span>
                    </div>

                    {/* Icon Image */}
                    {item.icon?.url && (
                      <div className="mt-2">
                        <PrismicNextImage
                          field={item.icon}
                          className="w-[100px] h-[100px] md:w-[120px] md:h-[120px] object-contain"
                          fallbackAlt=""
                        />
                      </div>
                    )}

                    {/* Text Content */}
                    <div className="flex flex-col items-center gap-3 text-center">
                      {/* Step Title */}
                      {item.step_title && (
                        <h3 className="font-trap text-xl md:text-[22px] font-semibold leading-[120%] text-black m-0">
                          {item.step_title}
                        </h3>
                      )}

                      {/* Description */}
                      {item.step_description && (
                        <p className="font-inter text-[15px] md:text-base text-black/55 leading-[155%] m-0">
                          {item.step_description}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              // Grid Layout for 4 items (OUR METHOD style)
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-[1100px]">
                {slice.items.map((item, index) => (
                  <article
                    key={index}
                    className={`relative w-full min-h-[361px] bg-black/5 rounded-[16px] flex flex-col overflow-hidden transition-all duration-700 hover:bg-black/[0.07] hover:shadow-lg hover:-translate-y-1 ${
                      visibleCards[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    }`}
                  >
                    {/* Text Content */}
                    <div className="flex flex-col gap-2 p-8 pb-[140px]">
                      {/* Step Title */}
                      {item.step_title && (
                        <h3 className="font-trap text-xl md:text-2xl font-semibold leading-[1.2] tracking-[-0.48px] text-black m-0 max-w-[402px]">
                          {item.step_title}
                        </h3>
                      )}

                      {/* Description */}
                      {item.step_description && (
                        <p className="font-inter text-base md:text-lg font-medium text-black/55 leading-[145%] tracking-[-0.09px] m-0">
                          {item.step_description}
                        </p>
                      )}

                      {/* Bullet Points */}
                      {(item as any).bullet_points && (
                        <ul className="list-disc list-inside font-inter text-base md:text-lg font-normal text-black/55 leading-[145%] tracking-[-0.09px] m-0 mt-2 pl-2">
                          {(item as any).bullet_points.split('\n').map((point: string, idx: number) => (
                            point.trim() && (
                              <li key={idx} className="m-0">{point.trim()}</li>
                            )
                          ))}
                        </ul>
                      )}

                      {/* Red Dot */}
                      <div className="absolute right-[15px] top-[15px] w-[17px] h-[17px]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                          <circle cx="8.5" cy="8.5" fill="#F02C2C" r="8.5" />
                        </svg>
                      </div>
                    </div>

                    {/* Icon at Bottom Left */}
                    {item.icon?.url && (
                      <div className="absolute bottom-0 left-0">
                        <PrismicNextImage
                          field={item.icon}
                          className="w-[120px] h-[120px] object-contain"
                          fallbackAlt=""
                          style={{ filter: 'none' }}
                        />
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}

            {/* Button */}
            {slice.primary.button_text && (
              <PrismicNextLink
                field={slice.primary.button_link}
                className={`inline-flex items-center justify-center px-6 py-3.5 rounded-[10px] font-mono text-base md:text-[17px] leading-[145%] transition-all duration-300 hover:scale-[1.02] ${
                  isHorizontalLayout
                    ? "bg-[#F02C2C] text-white hover:bg-[#d92626]"
                    : "border-2 border-black/15 text-black hover:border-black/30"
                }`}
              >
                {slice.primary.button_text}
              </PrismicNextLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
