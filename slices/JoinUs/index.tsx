"use client";

import { useEffect, useRef } from "react";
import type { JoinUsSlice } from "@/prismicio-types";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type JoinUsProps = SliceComponentProps<JoinUsSlice>;

const JoinUs = ({ slice }: JoinUsProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  const primary = slice.primary as any;

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left content animation
      gsap.fromTo(
        ".join-left",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // Stats animation
      gsap.fromTo(
        ".join-stat",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // CTA animation
      gsap.fromTo(
        ".join-cta",
        { opacity: 0, x: 20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          delay: 0.3,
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

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-white py-20 md:py-28 border-t border-black/[0.06]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left - Text */}
          <div className="join-left opacity-0 lg:col-span-6">
            <span className="text-[11px] text-black/30 uppercase tracking-[0.2em] font-medium block mb-5">
              Careers
            </span>
            <h2 className="text-2xl md:text-3xl font-trap font-semibold text-[#0a0a0a] mb-4">
              {primary.title || "Join our team"}
            </h2>
            {primary.card_description && (
              <p className="text-base text-black/50 leading-relaxed max-w-md">
                {primary.card_description}
              </p>
            )}
          </div>

          {/* Right - Stats & CTA */}
          <div className="lg:col-span-6 flex flex-col sm:flex-row items-start sm:items-center gap-10 lg:justify-end">
            <div className="flex gap-10">
              <div className="join-stat opacity-0">
                <span className="block text-3xl md:text-4xl font-trap font-bold text-[#0a0a0a] leading-none">
                  50+
                </span>
                <span className="text-xs text-black/40 uppercase tracking-[0.1em] block mt-2">
                  Team members
                </span>
              </div>
              <div className="join-stat opacity-0">
                <span className="block text-3xl md:text-4xl font-trap font-bold text-[#0a0a0a] leading-none">
                  8
                </span>
                <span className="text-xs text-black/40 uppercase tracking-[0.1em] block mt-2">
                  Open roles
                </span>
              </div>
            </div>

            {primary.button_text && (
              <PrismicNextLink
                field={primary.button_link}
                className="join-cta opacity-0 group inline-flex items-center gap-3"
              >
                <span className="text-base font-trap font-medium text-[#0a0a0a] group-hover:text-[#E63946] transition-colors">
                  {primary.button_text}
                </span>
                <svg className="w-4 h-4 text-[#0a0a0a] group-hover:text-[#E63946] group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </PrismicNextLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinUs;
