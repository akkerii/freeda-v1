"use client";

import { useEffect, useRef } from "react";
import type { LogoCloudSlice } from "@/prismicio-types";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type LogoCloudProps = SliceComponentProps<LogoCloudSlice>;

const LogoCloud = ({ slice }: LogoCloudProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const logos = slice.items || [];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Label animation
      gsap.fromTo(
        ".logo-label",
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
        }
      );

      // Logos animation with stagger
      gsap.fromTo(
        ".logo-item",
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-white py-14 md:py-16 border-b border-black/[0.06]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        {/* Centered Label - like their old site */}
        <p className="logo-label opacity-0 text-center text-[10px] md:text-[11px] text-black/40 uppercase tracking-[0.25em] font-medium mb-10">
          Helping the world's leading brands open doors faster
        </p>

        {/* Logos Row - Centered */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-10 lg:gap-14">
          {logos.map((item, index) => (
            <div key={index} className="logo-item opacity-0">
              {item.logo?.url && (
                <PrismicNextImage
                  field={item.logo}
                  className="h-6 md:h-7 w-auto max-w-[100px] md:max-w-[110px] object-contain grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-400"
                  fallbackAlt=""
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoCloud;
