"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type StatsByNumbersProps = SliceComponentProps<Content.StatsByNumbersSlice>;

// Animated counter component
const AnimatedCounter = ({ value, suffix = "" }: { value: string; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  // Parse the numeric value
  const numericValue = parseInt(value.replace(/[^0-9]/g, "")) || 0;
  const hasPlus = value.includes("+");
  const hasPercent = value.includes("%");

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: "top 85%",
      onEnter: () => {
        if (!hasAnimated.current) {
          hasAnimated.current = true;
          gsap.to({ val: 0 }, {
            val: numericValue,
            duration: 2,
            ease: "power2.out",
            onUpdate: function() {
              setCount(Math.floor(this.targets()[0].val));
            }
          });
        }
      }
    });

    return () => trigger.kill();
  }, [numericValue]);

  return (
    <span ref={ref}>
      {count}{hasPlus ? "+" : ""}{hasPercent ? "%" : ""}{suffix}
    </span>
  );
};

const StatsByNumbers = ({ slice }: StatsByNumbersProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        ".stats-header",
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

      // Stats animation with stagger
      gsap.fromTo(
        ".stat-item",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".stats-grid",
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
      className="relative bg-[#0a0a0a] py-24 md:py-32 overflow-hidden"
    >
      {/* Subtle gradient accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(230,57,70,0.4) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      <div className="max-w-[1100px] mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        {slice.primary.title && (
          <div className="stats-header opacity-0 mb-16 md:mb-20">
            <span className="text-[11px] text-white/30 uppercase tracking-[0.2em] font-medium block mb-5">
              Impact
            </span>
            <h2 className="text-2xl md:text-3xl font-trap font-semibold text-white max-w-[450px]">
              {slice.primary.title}
            </h2>
          </div>
        )}

        {/* Stats Grid */}
        <div className="stats-grid grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {slice.items.map((item, index) => (
            <div key={index} className="stat-item opacity-0 group relative">
              {/* Decorative line */}
              <div className="absolute -left-4 top-0 w-[2px] h-full bg-gradient-to-b from-[#E63946] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Number with animated counter */}
              <span className="block text-5xl md:text-6xl lg:text-7xl font-trap font-bold text-white leading-none tracking-tight group-hover:text-[#E63946] transition-colors duration-500">
                <AnimatedCounter value={item.stat_value || "0"} />
              </span>
              {/* Label */}
              <span className="text-sm text-white/40 uppercase tracking-[0.1em] block mt-4">
                {item.stat_label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsByNumbers;
