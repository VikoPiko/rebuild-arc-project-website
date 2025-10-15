"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const ScrollProgress = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!barRef.current) return;

    gsap.fromTo(
      barRef.current,
      {
        width: "0%",
      },
      {
        width: "100%",
        scrollTrigger: {
          trigger: barRef.current,
          start: "top top",
          end: "40% bottom",
          scrub: true,
        },
      }
    );
  }, []);

  return (
    <div className="h-[0.5rem] w-full bg-gray-200">
      <div
        ref={barRef}
        className="h-[0.5rem] bg-black"
        style={{ width: "0%" }}
      />
    </div>
  );
};

export default ScrollProgress;
