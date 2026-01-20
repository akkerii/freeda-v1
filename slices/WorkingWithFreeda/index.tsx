"use client";

import { useEffect, useRef } from "react";
import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type WorkingWithFreedaProps =
  SliceComponentProps<Content.WorkingWithFreedaSlice>;

const benefits = [
  {
    number: "01",
    title: "Risk Detection",
    description: "Identify compliance gaps before they become costly issues",
  },
  {
    number: "02",
    title: "Smart Analysis",
    description: "AI-powered document review that learns your requirements",
  },
  {
    number: "03",
    title: "Team Sync",
    description: "Keep stakeholders aligned with real-time collaboration",
  },
];

const WorkingWithFreeda = ({ slice }: WorkingWithFreedaProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        ".wwf-heading",
        { opacity: 0, y: 50 },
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

      // Description animation
      gsap.fromTo(
        ".wwf-desc",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // Benefits cards stagger
      gsap.fromTo(
        ".wwf-card",
        { opacity: 0, y: 40, rotateX: -10 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".wwf-cards",
            start: "top 80%",
          },
        }
      );

      // CTA animation
      gsap.fromTo(
        ".wwf-cta",
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          delay: 0.5,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // Background line animation
      gsap.fromTo(
        ".wwf-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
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
      className="relative bg-[#0a0a0a] py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent wwf-line origin-top" />

      {/* Gradient orbs */}
      <div
        className="absolute top-20 left-10 w-[400px] h-[400px] rounded-full opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(230,57,70,0.3) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute bottom-20 right-10 w-[300px] h-[300px] rounded-full opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <span className="inline-block px-4 py-2 bg-white/5 rounded-full text-[11px] text-white/50 uppercase tracking-[0.2em] font-medium mb-6">
            Why Freeda
          </span>

          <h2 className="wwf-heading opacity-0 text-4xl md:text-5xl lg:text-6xl font-trap font-semibold text-white leading-[1.1] mb-6">
            Working with{" "}
            <span className="text-[#E63946]">Freeda</span>
          </h2>

          <p className="wwf-desc opacity-0 text-lg md:text-xl text-white/50 max-w-[600px] mx-auto leading-relaxed">
            {slice.primary.description ||
              "We don't just deliver analyses. We help structure how risk is managed at every stage of your project."}
          </p>
        </div>

        {/* Benefits Cards */}
        <div className="wwf-cards grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="wwf-card opacity-0 group relative bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-8 hover:bg-white/[0.06] hover:border-[#E63946]/30 transition-all duration-500"
            >
              {/* Number */}
              <span className="absolute top-6 right-6 text-6xl font-trap font-bold text-white/[0.03] group-hover:text-[#E63946]/10 transition-colors duration-500">
                {benefit.number}
              </span>

              {/* Icon indicator */}
              <div className="w-10 h-10 rounded-full bg-[#E63946]/10 flex items-center justify-center mb-6 group-hover:bg-[#E63946]/20 transition-colors">
                <div className="w-2 h-2 rounded-full bg-[#E63946]" />
              </div>

              <h3 className="font-trap text-xl md:text-2xl font-semibold text-white mb-3 group-hover:text-[#E63946] transition-colors">
                {benefit.title}
              </h3>

              <p className="text-white/40 text-sm md:text-base leading-relaxed group-hover:text-white/60 transition-colors">
                {benefit.description}
              </p>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#E63946]/0 to-transparent group-hover:via-[#E63946]/50 transition-all duration-500" />
            </div>
          ))}
        </div>

        {/* CTA */}
        {slice.primary.button_text && (
          <div className="wwf-cta opacity-0 text-center">
            <PrismicNextLink
              field={slice.primary.button_link}
              className="group inline-flex items-center gap-4 px-8 py-4 bg-[#E63946] rounded-full text-white font-trap font-medium text-base hover:bg-[#d63340] transition-all duration-300 hover:shadow-[0_0_40px_rgba(230,57,70,0.3)]"
            >
              {slice.primary.button_text}
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors">
                <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </PrismicNextLink>
          </div>
        )}

        {/* Background image overlay (if provided) */}
        {slice.primary.background_image?.url && (
          <div className="absolute inset-0 -z-10 opacity-10">
            <img
              src={slice.primary.background_image.url}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/80 to-[#0a0a0a]" />
          </div>
        )}
      </div>
    </section>
  );
};

export default WorkingWithFreeda;
