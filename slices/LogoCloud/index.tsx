"use client";

import { useEffect, useRef, useState } from "react";
import type { LogoCloudSlice } from "@/prismicio-types";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type LogoCloudProps = SliceComponentProps<LogoCloudSlice>;

const LogoCloud = ({ slice }: LogoCloudProps) => {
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
      className="bg-white py-12 md:py-20 overflow-hidden"
    >
      {slice.primary.title && (
        <p
          className={`font-trap text-center text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-semibold text-black/55 tracking-[-0.02em] leading-[110%] mb-10 md:mb-14 px-5 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {slice.primary.title}
        </p>
      )}

      {/* Marquee - Infinite horizontal scroll */}
      <div
        className={`relative w-full overflow-hidden transition-all duration-1000 delay-200 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex animate-marquee hover:pause">
          {[0, 1, 2, 3].map((setIndex) => (
            <div key={`set-${setIndex}`} className="flex items-center gap-10 md:gap-16 lg:gap-20 shrink-0 pr-10 md:pr-16 lg:pr-20">
              {slice.items.map((item, index) => (
                <div
                  key={`${setIndex}-${index}`}
                  className="shrink-0 flex items-center justify-center h-[32px] md:h-[40px] transition-all duration-300 hover:scale-105"
                >
                  {item.logo?.url && (
                    <PrismicNextImage
                      field={item.logo}
                      className="h-full w-auto max-w-[120px] md:max-w-[140px] object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                      fallbackAlt=""
                    />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoCloud;
