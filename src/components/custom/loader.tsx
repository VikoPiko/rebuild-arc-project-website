"use client";

import { useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useMotionTemplate,
} from "framer-motion";

export default function Loader({ onFinish }: { onFinish: () => void }) {
  const [completed, setCompleted] = useState(false);

  const progress = useMotionValue(0);
  const rounded = useTransform(progress, (v) => Math.floor(v));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(progress, 100, {
      duration: 1,
      onUpdate: (v) => {
        if (v >= 100 && !completed) {
          setCompleted(true);
          setTimeout(onFinish, 200);
        }
      },
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [completed, onFinish, progress]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => setDisplay(v));
    return () => unsubscribe();
  }, [rounded]);

  return (
    <div className="relative inset-0 flex items-start justify-between bg-black z-50 pointer-events-none h-screen">
      <motion.span className="text-4xl font-bold text-white ml-3 mt-1">
        {display}%
      </motion.span>
      <p className="absolute top-5 left-[40%] text-2xl font-bold text-white">
        Remaking cool websites :P
      </p>
      <h1 className="absolute top-3 right-1 text-9xl font-bold text-white">
        Viko.
      </h1>
    </div>
  );
}
// // components/Loader.tsx
// "use client";

// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";

// export default function Loader({ onFinish }: { onFinish: () => void }) {
//   const [progress, setProgress] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setProgress((prev) => {
//         if (prev >= 100) {
//           clearInterval(interval);
//           setTimeout(onFinish, 500);
//           return 100;
//         }
//         return prev + Math.random() * 5;
//       });
//     }, 100);

//     return () => clearInterval(interval);
//   }, [onFinish]);

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
//       <div className="w-64 h-4 bg-gray-200 rounded overflow-hidden">
//         <motion.div
//           className="h-4 bg-blue-500 rounded"
//           initial={{ width: 0 }}
//           animate={{ width: `${progress}%` }}
//           transition={{ ease: "easeOut", duration: 0.1 }}
//         />
//       </div>
//       <motion.span
//         className="mt-4 text-gray-700 font-medium absolute top-1/2 translate-y-6"
//         animate={{ opacity: [0, 1, 0.5, 1] }}
//         transition={{ repeat: Infinity, duration: 1 }}
//       >
//         {Math.floor(progress)}%
//       </motion.span>
//     </div>
//   );
// }
