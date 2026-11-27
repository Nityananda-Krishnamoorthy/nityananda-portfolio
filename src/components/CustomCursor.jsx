import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";

const CustomCursor = () => {
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable custom cursor on non-touch devices with fine pointers
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    setIsVisible(true);
    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    if (!dot || !ring) return;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    const xDot = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power2.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power2.out" });

    const xRing = gsap.quickTo(ring, "x", { duration: 0.25, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.25, ease: "power3.out" });

    const handleMouseMove = (e) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
    };

    const handleMouseDown = () => {
      gsap.to(ring, { scale: 1.6, borderColor: "#a855f7", duration: 0.2 });
      gsap.to(dot, { scale: 0.5, backgroundColor: "#c084fc", duration: 0.2 });
    };

    const handleMouseUp = () => {
      gsap.to(ring, { scale: 1, borderColor: "rgba(168, 85, 247, 0.4)", duration: 0.2 });
      gsap.to(dot, { scale: 1, backgroundColor: "#ffffff", duration: 0.2 });
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Precision inner dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-white pointer-events-none z-[9999] mix-blend-difference"
      />
      {/* Outer tracking ring */}
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border border-purple-500/40 pointer-events-none z-[9998] transition-opacity duration-300"
      />
    </>
  );
};

export default CustomCursor;
