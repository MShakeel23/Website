"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

function SingleCounter({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 100,
    mass: 1,
  });

  useEffect(() => {
    if (inView) {
      motionValue.set(target);
    }
  }, [inView, target, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.round(latest).toString();
      }
    });
  }, [springValue]);

  return <span ref={ref}>0</span>;
}

export function AnimatedCounter({ value }: { value: string }) {
  const parts = value.split(/(\d+)/);

  return (
    <span className="inline-block">
      {parts.map((part, i) => {
        if (/^\d+$/.test(part)) {
          return <SingleCounter key={i} target={parseInt(part, 10)} />;
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}
