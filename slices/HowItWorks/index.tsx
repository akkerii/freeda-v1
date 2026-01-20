"use client";

import { useEffect, useRef } from "react";
import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type HowItWorksProps = SliceComponentProps<Content.HowItWorksSlice>;

const HowItWorks = ({ slice }: HowItWorksProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text animation
      gsap.fromTo(
        ".hiw-text",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // Line animation
      gsap.fromTo(
        ".hiw-line",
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

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#fafafa] py-28 md:py-36 overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-[#E63946]/20" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-[#E63946]/20" />

      <div className="max-w-[900px] mx-auto px-6 md:px-10 text-center relative z-10">
        {/* Top decorative line */}
        <div className="hiw-line h-[1px] w-24 bg-[#E63946] mx-auto mb-10 origin-center" />

        <h2 className="hiw-text opacity-0 text-2xl md:text-3xl lg:text-[2.75rem] font-trap font-medium text-[#0a0a0a] leading-[1.35]">
          Made for Fast Growing Teams that Need to Deliver Projects in{" "}
          <span className="text-[#E63946]">Weeks, not Months.</span>
        </h2>

        {/* Bottom decorative line */}
        <div className="hiw-line h-[1px] w-24 bg-[#E63946] mx-auto mt-10 origin-center" />
      </div>
    </section>
  );
};

export default HowItWorks;
