"use client";

import { motion, useSpring, useTime, useTransform } from "framer-motion";
import { useEffect } from "react";

export default function Button1() {
  const time = useTime();

  const rotate = useTransform(time, [0, 3000], [0, 360], {
    clamp: false,
  });
  const rotatingBg = useTransform(rotate, (r) => {
    return `conic-gradient(from ${r}deg, #ff4545, #00ff99, #006aff, #ff0095, #ff4545)`;
  });

  const pulse = useSpring(0, { damping: 0, mass: 5, stiffness: 10 });

  useEffect(() => {
    pulse.set(10);
  }, []);

  return (
    <main className="flex flex-col items-center text-neutral-100">
      <div className="relative">
        <button className="relative rounded-3xl bg-blue-500 hover:bg-red-500 px-8 py-4  transition-colors duration-200 z-10">
          Click me
        </button>
        <motion.div
          className="absolute -inset-[1px] rounded-3xl"
          style={{
            background: rotatingBg,
          }}></motion.div>
      </div>
    </main>
  );
}
