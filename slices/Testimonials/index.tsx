"use client";

import { useState, useEffect, useRef } from "react";
import type { Content } from "@prismicio/client";
import { isFilled } from "@prismicio/client";
import { SliceComponentProps, PrismicRichText } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type TestimonialsProps = SliceComponentProps<Content.TestimonialsSlice>;

// Helper function to convert YouTube URL to embed URL
function getYouTubeEmbedUrl(url: string): string | null {
  if (!url) return null;

  // Match various YouTube URL formats
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  const videoId = match && match[2].length === 11 ? match[2] : null;

  if (!videoId) return null;

  // Check for timestamp parameter (t= or start=)
  const timeMatch = url.match(/[?&](t|start)=(\d+)/);
  const startTime = timeMatch ? timeMatch[2] : null;

  return `https://www.youtube.com/embed/${videoId}${startTime ? `?start=${startTime}` : ''}`;
}

const Testimonials = ({ slice }: TestimonialsProps) => {
  // Track which testimonial is selected (0 = first card by default)
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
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
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Get the active testimonial data
  const items = (slice.items || []) as any[];
  const primary = slice.primary as any;

  // Get active testimonial - ensure we have items and valid index
  const activeItem = items[selectedIndex];
  const activeTestimonial = activeItem
    ? {
        logo: activeItem.company_logo,
        quote: activeItem.quote,
        authorImage: activeItem.author_image,
        authorName: activeItem.author_name,
        authorTitle: activeItem.author_title,
        videoUrl: activeItem.video_url,
      }
    : {
        logo: primary.featured_logo,
        quote: primary.featured_quote,
        authorImage: primary.author_image,
        authorName: primary.author_name,
        authorTitle: primary.author_title,
        videoUrl: null,
      };

  return (
    <section
      ref={sectionRef}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-white py-16 md:py-24"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-12">
        {/* Title */}
        {primary.title && (
          <h2
            className={`font-trap text-3xl md:text-[42px] font-semibold leading-[1.16] text-black text-center mb-12 md:mb-16 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {primary.title}
          </h2>
        )}

        {/* Layout Container */}
        <div className="flex flex-col lg:flex-row gap-5 items-stretch">
          {/* Featured Testimonial Card - Left */}
          <article
            className={`relative w-full lg:w-[360px] h-auto lg:h-[450px] bg-[#F7F7F7] rounded-[16px] p-8 flex flex-col flex-shrink-0 overflow-hidden transition-all duration-700 delay-100 hover:shadow-lg border border-black/[0.03] ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            {/* Logo and Quote Section */}
            <div className="flex flex-col gap-6 flex-1 min-h-0">
              {/* Company Logo */}
              {isFilled.image(activeTestimonial.logo) && (
                <div className="h-[31px] w-full max-w-[153px] flex-shrink-0">
                  <PrismicNextImage
                    field={activeTestimonial.logo}
                    className="h-full w-auto object-contain object-left"
                    fallbackAlt=""
                  />
                </div>
              )}

              {/* Quote */}
              {isFilled.richText(activeTestimonial.quote) && (
                <div className="font-inter text-[16px] text-black leading-normal [&_p]:m-0 overflow-y-auto flex-1">
                  <span className="block text-[36px] leading-none mb-1">"</span>
                  <PrismicRichText field={activeTestimonial.quote} />
                </div>
              )}
            </div>

            {/* Author Info */}
            <div className="flex flex-col gap-[14px] mt-4 flex-shrink-0">
              {/* Author Image */}
              {isFilled.image(activeTestimonial.authorImage) && (
                <div className="w-[49px] h-[49px] rounded-full overflow-hidden">
                  <PrismicNextImage
                    field={activeTestimonial.authorImage}
                    className="w-full h-full object-cover"
                    fallbackAlt=""
                  />
                </div>
              )}

              {/* Author Name and Title */}
              {activeTestimonial.authorName && (
                <p className="font-trap text-[16px] font-semibold uppercase text-black m-0">
                  {activeTestimonial.authorName}
                  {activeTestimonial.authorTitle && ` - ${activeTestimonial.authorTitle}`}
                </p>
              )}
            </div>
          </article>

          {/* Video - Center */}
          <article
            className={`relative w-full lg:flex-1 h-[280px] md:h-[380px] lg:h-[450px] bg-[#1a1a1a] rounded-[16px] overflow-hidden transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            {/* YouTube Video Embed */}
            {primary.youtube_url && getYouTubeEmbedUrl(primary.youtube_url) ? (
              <div className="absolute inset-0">
                <iframe
                  src={getYouTubeEmbedUrl(primary.youtube_url)!}
                  title="Testimonial Video"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a]">
                <div className="w-20 h-20 rounded-full bg-[#F02C2C] flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
                  <svg className="w-8 h-8 text-white ml-1" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5,3 19,12 5,21" />
                  </svg>
                </div>
              </div>
            )}
          </article>

          {/* Side Cards - Right Column - Clickable (hide selected one) */}
          <div
            className={`flex flex-col gap-4 w-full lg:w-[220px] flex-shrink-0 justify-end transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            {/* Only show non-selected testimonial cards */}
            {items.map((item: any, index: number) => {
              // Skip the currently selected item
              if (index === selectedIndex) return null;

              return (
                <button
                  key={index}
                  onClick={() => setSelectedIndex(index)}
                  className="relative h-[90px] rounded-[12px] px-6 py-5 flex items-center justify-start transition-all cursor-pointer bg-[#F5F5F5] hover:bg-[#EBEBEB] hover:shadow-md border border-black/[0.03]"
                >
                  {/* Company Logo */}
                  <div className="h-[36px] w-[100px]">
                    {isFilled.image(item.company_logo) ? (
                      <PrismicNextImage
                        field={item.company_logo}
                        className="h-full w-auto object-contain object-left"
                        fallbackAlt=""
                      />
                    ) : (
                      <span className="text-sm text-black/50">No logo</span>
                    )}
                  </div>

                  {/* Red Dot */}
                  <div className="absolute right-4 top-4 w-2.5 h-2.5 rounded-full bg-[#F02C2C]" />

                  {/* Coming Soon Text */}
                  {item.is_coming_soon && (
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 translate-x-[30px]">
                      <p className="font-inter text-[12px] text-black/30 leading-[1.45] m-0">
                        coming soon
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
