"use client";

import { useState, useRef, useEffect } from "react";
import type { HeroSlice } from "@/prismicio-types";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type HeroProps = SliceComponentProps<HeroSlice>;

// Magnetic button component
const MagneticButton = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const buttonRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const button = buttonRef.current;
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.35;
    const deltaY = (e.clientY - centerY) * 0.35;

    gsap.to(button, {
      x: deltaX,
      y: deltaY,
      duration: 0.6,
      ease: "power3.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.5)",
    });
  };

  return (
    <div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </div>
  );
};

// Character-by-character text animation
const AnimatedHeading = ({ text }: { text: string }) => {
  const words = text.split(" ");

  return (
    <h1 className="text-display text-white max-w-[1100px]">
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block mr-[0.25em]">
          {word.split("").map((char, charIndex) => (
            <span
              key={charIndex}
              className="inline-block opacity-0"
              style={{
                animation: `charReveal 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${
                  (wordIndex * word.length + charIndex) * 0.03
                }s forwards`,
              }}
            >
              {char}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
};

const Hero = ({ slice }: HeroProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const parallaxLayer1 = useRef<HTMLDivElement>(null);
  const parallaxLayer2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // CTA reveal
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 80, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2, delay: 0.8, ease: "power3.out" }
      );

      // Parallax on scroll
      gsap.to(parallaxLayer1.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      gsap.to(parallaxLayer2.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const headingText = (slice.primary.heading as string) || "You build. We de-risk.";

  return (
    <section
      ref={heroRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative w-full h-screen min-h-[800px] overflow-hidden bg-black"
    >
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[10%] left-[5%] w-[600px] h-[600px] rounded-full opacity-30"
          style={{
            background: "radial-gradient(circle, rgba(240,44,44,0.4) 0%, transparent 70%)",
            filter: "blur(80px)",
            animation: "float 20s ease-in-out infinite",
          }}
        />
        <div
          className="absolute top-[30%] right-[10%] w-[500px] h-[500px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(59,130,246,0.3) 0%, transparent 70%)",
            filter: "blur(100px)",
            animation: "float 25s ease-in-out infinite reverse",
          }}
        />
        <div
          className="absolute bottom-[10%] left-[30%] w-[700px] h-[700px] rounded-full opacity-25"
          style={{
            background: "radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)",
            filter: "blur(120px)",
            animation: "float 30s ease-in-out infinite",
          }}
        />
      </div>

      {/* Background Image with Parallax */}
      <div ref={parallaxLayer1} className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="w-full h-[120%] object-cover scale-110"
        />
      </div>

      {/* Gradient Overlays */}
      <div ref={parallaxLayer2} className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Header */}
      <header className="relative z-50 flex items-center justify-between px-6 md:px-10 lg:px-16 py-6">
        <a href="/" className="flex items-center no-underline hover:opacity-80 transition-opacity duration-300">
          <img src="/images/freeda-logo.svg" alt="Freeda" className="h-8 md:h-10 w-auto" />
        </a>

        <nav className="hidden md:flex items-center gap-10">
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="font-inter text-[15px] text-white/70 hover:text-white transition-colors duration-300 flex items-center gap-1.5"
            >
              Applications
              <svg
                className={`w-4 h-4 transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {isDropdownOpen && (
              <div className="absolute top-full left-0 mt-3 w-52 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden animate-fade-in-up">
                <a
                  href="/case-study"
                  className="block px-5 py-3.5 font-inter text-[14px] text-white/80 no-underline hover:bg-white/10 transition-all duration-200"
                >
                  Case Study
                </a>
                <a
                  href="/use-cases"
                  className="block px-5 py-3.5 font-inter text-[14px] text-white/80 no-underline hover:bg-white/10 transition-all duration-200"
                >
                  Use Cases
                </a>
              </div>
            )}
          </div>
          <a href="/working-with-freeda" className="font-inter text-[15px] text-white/70 hover:text-white transition-colors duration-300">
            Working with Freeda
          </a>
          <a href="/resources" className="font-inter text-[15px] text-white/70 hover:text-white transition-colors duration-300">
            Resources
          </a>
        </nav>

        <MagneticButton>
          <PrismicNextLink
            field={slice.primary.header_button_link}
            className="hidden sm:flex items-center justify-center px-6 py-3 bg-white rounded-full font-inter text-[14px] font-medium text-black no-underline hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-300"
          >
            {slice.primary.header_button_text || "Contact Us"}
          </PrismicNextLink>
        </MagneticButton>
      </header>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center h-[calc(100vh-120px)] min-h-[680px] px-6">
        {/* Animated Heading */}
        <AnimatedHeading text={headingText} />

        {/* Description */}
        {slice.primary.description && slice.primary.description.length > 0 && (
          <div
            className="mt-8 max-w-[500px] text-body-lg text-white/50 [&_p]:m-0"
            style={{ animation: "fadeInUp 1s ease-out 0.8s both" }}
          >
            <PrismicRichText field={slice.primary.description} />
          </div>
        )}

        {/* Simple CTA Button */}
        <div ref={ctaRef} className="mt-10 opacity-0">
          <MagneticButton>
            <PrismicNextLink
              field={slice.primary.primary_button_link}
              className="group inline-flex items-center gap-3 h-12 px-8 bg-white rounded-full font-inter text-[14px] font-medium text-black hover:bg-[#E63946] hover:text-white transition-all duration-300"
            >
              {slice.primary.primary_button_text || "Learn more"}
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </PrismicNextLink>
          </MagneticButton>
        </div>
      </div>

      <style jsx>{`
        @keyframes charReveal {
          from {
            opacity: 0;
            transform: translateY(40px) rotateX(-90deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) rotateX(0);
          }
        }
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.05); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
