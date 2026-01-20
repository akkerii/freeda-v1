"use client";

import { useEffect, useRef } from "react";
import type { DarkCtaSlice } from "@/prismicio-types";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type DarkCtaProps = SliceComponentProps<DarkCtaSlice>;

const DarkCta = ({ slice }: DarkCtaProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Label animation
      gsap.fromTo(
        ".cta-label",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // Title animation
      gsap.fromTo(
        ".cta-title",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // Button animation
      gsap.fromTo(
        ".cta-button",
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // Decorative line animation
      gsap.fromTo(
        ".cta-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const title = (slice.primary.title as string) || "Let's build something together";

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#0a0a0a] py-28 md:py-36 overflow-hidden"
    >
      {/* Decorative gradient blob */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(230,57,70,0.5) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-[1100px] mx-auto px-6 md:px-10 relative z-10">
        {/* Decorative top line */}
        <div className="cta-line h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mb-16 origin-left" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          {/* Left - Large Headline */}
          <div className="lg:col-span-8">
            <span className="cta-label opacity-0 text-[11px] text-white/30 uppercase tracking-[0.2em] font-medium block mb-6">
              Start a conversation
            </span>
            <h2 className="cta-title opacity-0 text-4xl md:text-5xl lg:text-6xl font-trap font-semibold text-white leading-[1.05]">
              {title}
            </h2>
          </div>

          {/* Right - CTA */}
          <div className="lg:col-span-4 lg:text-right">
            {slice.primary.button_text && (
              <PrismicNextLink
                field={slice.primary.button_link}
                className="cta-button opacity-0 group inline-flex items-center gap-4"
              >
                <span className="text-lg font-trap font-medium text-white group-hover:text-[#E63946] transition-colors duration-300">
                  {slice.primary.button_text || "Get in touch"}
                </span>
                <span className="flex items-center justify-center w-14 h-14 rounded-full border border-white/20 group-hover:border-[#E63946] group-hover:bg-[#E63946] transition-all duration-300">
                  <svg
                    className="w-5 h-5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </span>
              </PrismicNextLink>
            )}
          </div>
        </div>

        {/* Decorative bottom line */}
        <div className="cta-line h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mt-16 origin-right" />
      </div>
    </section>
  );
};

export default DarkCta;
