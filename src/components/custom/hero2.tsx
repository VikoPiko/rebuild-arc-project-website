"use client";

import React, { useRef } from "react";
import { motion } from "motion/react";

const HeroTwo = () => {
  const divRef = useRef<any>(null);
  return (
    <div className="h-[55vh] flex flex-wrap items-start justify-between max-w-[45vw] text-5xl font-semibold ml-5">
      <div className="flex flex-col gap-y-2 tracking-tight">
        <h1 className="text-amber-800/95">Architecture, Built for Life.</h1>
        <h1 className="text-black text-[40px] font-bold tracking-tight leading-10">
          We're architectural builders commited to responsible construction of
          timber-rich projects
        </h1>
      </div>
      <motion.div
        className="relative flex items-center cursor-pointer select-none h-auto -translate-y-14 "
        initial="rest"
        whileHover="hover"
        animate="rest"
      >
        {/* Square */}
        <motion.div
          className="w-8 h-8 bg-black mr-2"
          variants={{
            rest: { width: 0, opacity: 0 },
            hover: { width: 32, opacity: 1, backgroundColor: "#d97706" }, // amber-800/95
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            duration: 2,
          }}
        />
        <h1 className="text-2xl font-semibold transition-all duration-200 hover:text-amber-800">
          See Our Profile
        </h1>
      </motion.div>
    </div>
  );
};

export default HeroTwo;
