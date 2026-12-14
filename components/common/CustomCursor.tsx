"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, label[for], select, .cursor-pointer, [data-cursor="pointer"]';

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const innerDotRef = useRef<HTMLDivElement>(null);
  const innerRingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    document.documentElement.classList.add("custom-cursor");
    return () => {
      document.documentElement.classList.remove("custom-cursor");
    };
  }, []);

  useEffect(() => {
    if (!mounted) return;
    // Only show custom cursor on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    const innerDot = innerDotRef.current;
    const innerRing = innerRingRef.current;
    if (!dot || !ring || !innerDot || !innerRing) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let animationId = 0;
    let running = false;
    let isVisible = false;
    let isPointer = false;

    const setVisible = (v: boolean) => {
      if (isVisible === v) return;
      isVisible = v;
      dot.style.opacity = v ? "1" : "0";
      ring.style.opacity = v ? "1" : "0";
    };

    const setPointer = (p: boolean) => {
      if (isPointer === p) return;
      isPointer = p;
      if (p) {
        innerDot.classList.remove("w-1.5", "h-1.5", "opacity-100");
        innerDot.classList.add("w-2", "h-2", "opacity-80");
        innerRing.classList.remove("w-8", "h-8");
        innerRing.classList.add("w-10", "h-10", "border-accent/80", "bg-accent/5");
      } else {
        innerDot.classList.remove("w-2", "h-2", "opacity-80");
        innerDot.classList.add("w-1.5", "h-1.5", "opacity-100");
        innerRing.classList.remove("w-10", "h-10", "border-accent/80", "bg-accent/5");
        innerRing.classList.add("w-8", "h-8");
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;

      // Check if hovering interactive element
      // getComputedStyle은 mousemove마다 강제 style recalc를 유발하므로 selector 매칭만 사용
      const target = e.target as Element | null;
      setPointer(target?.closest(INTERACTIVE_SELECTOR) != null);

      startLoop();
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    // Smooth ring follow with lerp — 목표에 도달하면 rAF를 멈추고 mousemove 시 재개
    const animate = () => {
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        ringX = mouseX;
        ringY = mouseY;
        running = false;
      } else {
        ringX += dx * 0.12;
        ringY += dy * 0.12;
      }
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      if (running) animationId = requestAnimationFrame(animate);
    };

    function startLoop() {
      if (running) return;
      running = true;
      animationId = requestAnimationFrame(animate);
    }

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      cancelAnimationFrame(animationId);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <>
      {/* Cursor dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] will-change-transform"
        style={{ opacity: 0, transition: "opacity 0.2s" }}
      >
        <div
          ref={innerDotRef}
          className="rounded-full bg-accent transition-all duration-200 w-1.5 h-1.5 opacity-100"
        />
      </div>

      {/* Cursor ring */}
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] will-change-transform"
        style={{ opacity: 0, transition: "opacity 0.2s" }}
      >
        <div
          ref={innerRingRef}
          className="rounded-full border border-accent/50 transition-all duration-200 w-8 h-8"
        />
      </div>
    </>
  );
}
