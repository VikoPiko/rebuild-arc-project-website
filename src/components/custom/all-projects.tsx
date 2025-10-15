"use client";

import React from "react";
import { motion } from "motion/react";
const AllProjects = () => {
  return (
    <div className="mt-20 mb-20">
      <div>
        <motion.div
          className="relative flex items-center cursor-pointer select-none h-auto -translate-y-14"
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
            See All Projects
          </h1>
        </motion.div>
      </div>
    </div>
  );
};

export default AllProjects;
