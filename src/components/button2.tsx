"use client";

import { motion, useSpring, useTime, useTransform } from "framer-motion";
import { useEffect } from "react";

export default function Button2() {
  const time = useTime();

  const rotate = useTransform(time, [0, 3000], [0, 360], {
    clamp: false,
  });
  const rotatingBg = useTransform(rotate, (r) => {
    return `conic-gradient(from ${r}deg, #262626, #006aff)`;
  });

  const pulse = useSpring(0, { damping: 0, mass: 5, stiffness: 10 });

  useEffect(() => {
    pulse.set(10);
  }, []);

  return (
    <main className="flex flex-col items-center justify-center gap-10 bg-black text-neutral-100">
      <div className="relative">
        <button className="relative bg-neutral-700 px-6 py-2  hover:bg-neutral-800 transition-colors duration-200 z-10">
          Click me
        </button>
        <motion.div
          className="absolute -inset-[1px]"
          style={{
            background: rotatingBg,
          }}
        />
      </div>
    </main>
  );
}
