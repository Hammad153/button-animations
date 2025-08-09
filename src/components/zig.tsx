"use client";

import React from "react";
import { motion } from "framer-motion";

const ZigzagButton = () => {
  const zigzagAllSides = `
    polygon(
      /* TOP zigzag */
      0% 0%,
      5% 10%,
      10% 0%,
      15% 10%,
      20% 0%,
      25% 10%,
      30% 0%,
      35% 10%,
      40% 0%,
      45% 10%,
      50% 0%,
      55% 10%,
      60% 0%,
      65% 10%,
      70% 0%,
      75% 10%,
      80% 0%,
      85% 10%,
      90% 0%,
      95% 10%,
      100% 0%,

      /* RIGHT zigzag */
      100% 10%,
      90% 15%,
      100% 20%,
      90% 25%,
      100% 30%,
      90% 35%,
      100% 40%,
      90% 45%,
      100% 50%,
      90% 55%,
      100% 60%,
      90% 65%,
      100% 70%,
      90% 75%,
      100% 80%,
      90% 85%,
      100% 90%,
      90% 95%,
      100% 100%,

      /* BOTTOM zigzag */
      95% 90%,
      90% 100%,
      85% 90%,
      80% 100%,
      75% 90%,
      70% 100%,
      65% 90%,
      60% 100%,
      55% 90%,
      50% 100%,
      45% 90%,
      40% 100%,
      35% 90%,
      30% 100%,
      25% 90%,
      20% 100%,
      15% 90%,
      10% 100%,
      5% 90%,
      0% 100%,

      /* LEFT zigzag */
      10% 85%,
      0% 80%,
      10% 75%,
      0% 70%,
      10% 65%,
      0% 60%,
      10% 55%,
      0% 50%,
      10% 45%,
      0% 40%,
      10% 35%,
      0% 30%,
      10% 25%,
      0% 20%,
      10% 15%,
      0% 10%,
      0% 0%
    )
  `;

  return (
    <motion.button
      whileHover={{ scale: 1.05, backgroundColor: "#111", color: "#fff" }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300 }}
      style={{
        clipPath: zigzagAllSides,
        padding: "1rem 2rem",
        backgroundColor: "#f0f0f0",
        border: "none",
        cursor: "pointer",
        fontWeight: "bold",
        outline: "none",
      }}>
      Zigzag All Sides
    </motion.button>
  );
};

export default ZigzagButton;

export const ZigzagIrregularButton = () => {
  const irregularZigzagPath = `
    polygon(
      /* TOP (irregular) */
      0% 0%,
      6% 12%,
      12% 2%,
      18% 15%,
      24% 3%,
      30% 10%,
      38% 0%,
      46% 14%,
      54% 4%,
      62% 11%,
      70% 1%,
      78% 13%,
      86% 5%,
      94% 12%,
      100% 0%,

      /* RIGHT (irregular) */
      100% 12%,
      90% 18%,
      100% 28%,
      92% 35%,
      100% 44%,
      88% 52%,
      100% 60%,
      90% 67%,
      100% 76%,
      92% 84%,
      100% 92%,
      94% 100%,

      /* BOTTOM (irregular) */
      90% 88%,
      84% 100%,
      78% 85%,
      70% 100%,
      64% 91%,
      58% 100%,
      50% 89%,
      42% 100%,
      35% 88%,
      28% 100%,
      20% 91%,
      14% 100%,
      8% 90%,
      0% 100%,

      /* LEFT (irregular) */
      8% 88%,
      0% 78%,
      10% 70%,
      0% 60%,
      12% 52%,
      0% 44%,
      8% 36%,
      0% 28%,
      10% 20%,
      0% 12%,
      0% 0%
    )
  `;

  return (
    <motion.button
      whileHover={{ scale: 1.06, backgroundColor: "#0a0a0a", color: "#fff" }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", damping: 15, stiffness: 250 }}
      style={{
        clipPath: irregularZigzagPath,
        padding: "1rem 2.2rem",
        backgroundColor: "#f0f0f0",
        border: "none",
        cursor: "pointer",
        fontWeight: "bold",
        outline: "none",
      }}>
      Jagged Button
    </motion.button>
  );
};

export const JaggedRoundButton = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const circularZigzagPath = `
    polygon(
      50% 0%,
      60% 10%,
      70% 2%,
      80% 12%,
      90% 0%,
      100% 15%,
      94% 30%,
      100% 40%,
      88% 50%,
      100% 60%,
      92% 70%,
      100% 85%,
      90% 100%,
      80% 90%,
      70% 100%,
      60% 90%,
      50% 100%,
      40% 90%,
      30% 100%,
      20% 90%,
      10% 100%,
      0% 85%,
      8% 70%,
      0% 60%,
      12% 50%,
      0% 40%,
      10% 30%,
      0% 15%,
      10% 0%,
      20% 12%,
      30% 0%,
      40% 10%
    )
  `;

  return (
    <motion.button
      whileHover={{ scale: 1.08, backgroundColor: "#111", color: "#fff" }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 260, damping: 15 }}
      style={{
        clipPath: circularZigzagPath,
        padding: "1.2rem 2rem",
        backgroundColor: "#f0f0f0",
        border: "none",
        cursor: "pointer",
        fontWeight: "bold",
        borderRadius: "9999px",
        outline: "none",
        minWidth: "160px",
        textAlign: "center",
      }}>
      {/* Round Zigzag */}
      {children}
    </motion.button>
  );
};
