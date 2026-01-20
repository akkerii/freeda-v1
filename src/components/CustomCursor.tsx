"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorText, setCursorText] = useState("");

  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;
    if (!cursor || !cursorDot) return;

    // Mouse move handler
    const handleMouseMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: "power3.out",
      });

      gsap.to(cursorDot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out",
      });
    };

    // Hover detection for interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactiveElements = ["A", "BUTTON", "INPUT", "TEXTAREA"];
      const isInteractive =
        interactiveElements.includes(target.tagName) ||
        target.closest("a") ||
        target.closest("button") ||
        target.hasAttribute("data-cursor-hover") ||
        target.closest("[data-cursor-hover]");

      const cursorTextAttr = target.getAttribute("data-cursor-text") ||
        target.closest("[data-cursor-text]")?.getAttribute("data-cursor-text");

      if (cursorTextAttr) {
        setCursorText(cursorTextAttr);
        setIsHovering(true);
      } else if (isInteractive) {
        setIsHovering(true);
        setCursorText("");
      }
    };

    const handleMouseOut = () => {
      setIsHovering(false);
      setCursorText("");
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    // Add listeners
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  // Update cursor styles on state change
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    if (cursorText) {
      gsap.to(cursor, {
        width: 120,
        height: 120,
        duration: 0.3,
        ease: "power3.out",
      });
    } else if (isHovering) {
      gsap.to(cursor, {
        width: 80,
        height: 80,
        duration: 0.3,
        ease: "power3.out",
      });
    } else {
      gsap.to(cursor, {
        width: 40,
        height: 40,
        duration: 0.3,
        ease: "power3.out",
      });
    }

    if (isClicking) {
      gsap.to(cursor, {
        scale: 0.8,
        duration: 0.1,
        ease: "power2.out",
      });
    } else {
      gsap.to(cursor, {
        scale: 1,
        duration: 0.3,
        ease: "elastic.out(1, 0.5)",
      });
    }
  }, [isHovering, isClicking, cursorText]);

  return (
    <>
      {/* Main cursor ring */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-10 h-10 pointer-events-none z-[9999] mix-blend-difference hidden md:flex items-center justify-center"
        style={{
          transform: "translate(-50%, -50%)",
        }}
      >
        <div
          className={`w-full h-full rounded-full border transition-colors duration-300 flex items-center justify-center ${
            isHovering ? "border-white bg-white/10" : "border-white/50"
          }`}
        >
          {cursorText && (
            <span className="text-white text-xs font-medium whitespace-nowrap">
              {cursorText}
            </span>
          )}
        </div>
      </div>

      {/* Cursor dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block"
        style={{
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Hide default cursor */}
      <style jsx global>{`
        @media (min-width: 768px) {
          * {
            cursor: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
