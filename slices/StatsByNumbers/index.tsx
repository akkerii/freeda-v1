"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";

export type StatsByNumbersProps = SliceComponentProps<Content.StatsByNumbersSlice>;

// Parse number, prefix and suffix from stat value (e.g., "$20B" -> { prefix: "$", number: 20, suffix: "B" })
const parseStatValue = (value: string) => {
  const match = value.match(/^([^\d]*)([\d,.]+)(.*)$/);
  if (match) {
    const prefix = match[1] || "";
    const number = parseFloat(match[2].replace(/,/g, ""));
    const suffix = match[3] || "";
    return { prefix, number, suffix };
  }
  return { prefix: "", number: 0, suffix: value };
};

// Format number with commas
const formatNumber = (num: number) => {
  return Math.round(num).toLocaleString();
};

// Animated counter component
const AnimatedNumber = ({ value }: { value: string }) => {
  const [displayValue, setDisplayValue] = useState("0");
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            const { prefix, number, suffix } = parseStatValue(value);
            const duration = 2000; // 2 seconds
            const steps = 60;
            const stepDuration = duration / steps;
            let currentStep = 0;

            const timer = setInterval(() => {
              currentStep++;
              const progress = currentStep / steps;
              // Ease out cubic for smooth deceleration
              const easedProgress = 1 - Math.pow(1 - progress, 3);
              const currentValue = number * easedProgress;
              setDisplayValue(prefix + formatNumber(currentValue) + suffix);

              if (currentStep >= steps) {
                clearInterval(timer);
                setDisplayValue(prefix + formatNumber(number) + suffix);
              }
            }, stepDuration);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <span
      ref={ref}
      className="font-trap text-5xl sm:text-6xl md:text-7xl lg:text-[80px] font-semibold leading-[1] text-[#F02C2C] tracking-[-2px]"
    >
      {displayValue}
    </span>
  );
};

const StatsByNumbers = ({ slice }: StatsByNumbersProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [visibleStats, setVisibleStats] = useState<boolean[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Stagger stat animations
          slice.items.forEach((_, index) => {
            setTimeout(() => {
              setVisibleStats((prev) => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
            }, 200 + index * 150);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [slice.items]);

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="bg-white w-full py-8 md:py-12"
    >
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        {/* Rounded grey container */}
        <div className="bg-[#F2F2F2] rounded-[20px] md:rounded-[30px] py-16 md:py-20 lg:py-24 px-6 md:px-12 lg:px-16">
          {/* Title */}
          {slice.primary.title && (
            <h2
              className={`font-trap text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-semibold leading-[110%] text-black text-center mb-12 md:mb-16 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {slice.primary.title}
            </h2>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5 lg:gap-6">
            {slice.items.map((item, index) => (
              <article
                key={index}
                className={`relative flex flex-col items-center text-center gap-4 bg-white rounded-[16px] p-8 md:p-10 shadow-[0_2px_20px_rgba(0,0,0,0.03)] transition-all duration-700 hover:shadow-[0_8px_40px_rgba(0,0,0,0.06)] ${
                  visibleStats[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                {/* Red accent line at top */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#F02C2C] rounded-b-full" />

                {/* Stat Value - Animated Large Red Number */}
                {item.stat_value && (
                  <AnimatedNumber value={item.stat_value} />
                )}

                {/* Stat Label */}
                {item.stat_label && (
                  <h3 className="font-trap text-xl md:text-2xl font-semibold leading-[120%] text-black">
                    {item.stat_label}
                  </h3>
                )}

                {/* Stat Description */}
                {item.stat_description && (
                  <p className="font-inter text-[15px] md:text-base text-black/55 leading-[155%] max-w-[280px]">
                    {item.stat_description}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsByNumbers;
