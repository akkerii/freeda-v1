"use client";

import { useEffect, useRef } from "react";
import type { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type FooterProps = SliceComponentProps<Content.FooterSlice>;

const Footer = ({ slice }: FooterProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Brand animation
      gsap.fromTo(
        ".footer-brand",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
          },
        }
      );

      // Contact animation
      gsap.fromTo(
        ".footer-contact",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
          },
        }
      );

      // Bottom bar animation
      gsap.fromTo(
        ".footer-bottom",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-[#0a0a0a] border-t border-white/[0.08]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 py-16 md:py-20">
        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
          {/* Brand */}
          <div className="footer-brand opacity-0 md:col-span-5">
            <a href="/" className="inline-block mb-6">
              <img
                src="/images/freeda-logo-footer.svg"
                alt="Freeda"
                className="h-7 w-auto"
              />
            </a>
            <p className="text-sm text-white/30 leading-relaxed max-w-[280px]">
              Enterprise risk management for construction's most complex challenges.
            </p>
          </div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-3" />

          {/* Contact */}
          <div className="footer-contact opacity-0 md:col-span-4">
            <span className="text-[11px] text-white/20 uppercase tracking-[0.2em] block mb-5">
              Get in touch
            </span>
            <a
              href="mailto:hello@freeda.io"
              className="text-xl md:text-2xl font-trap font-medium text-white hover:text-[#E63946] transition-colors duration-300 block mb-8"
            >
              hello@freeda.io
            </a>

            {/* Social */}
            <div className="flex gap-5">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/30 hover:text-white transition-colors duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom opacity-0 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <span className="text-xs text-white/20">
            © 2024 Freeda
          </span>
          <div className="flex gap-8">
            <a href="#" className="text-xs text-white/20 hover:text-white/50 transition-colors">Privacy</a>
            <a href="#" className="text-xs text-white/20 hover:text-white/50 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
