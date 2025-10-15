"use client";

import { useState } from "react";
import Loader from "@/components/custom/loader";
import { AnimatePresence, motion } from "framer-motion";

export default function LoaderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Loader onFinish={() => setLoading(false)} />}
      <AnimatePresence mode="wait">
        {!loading && (
          <motion.div
            key="page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// "use client";

// import { useState, useEffect } from "react";
// import Loader from "@/components/custom/loader";
// import { AnimatePresence, motion } from "framer-motion";

// export default function LoaderProvider({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // You could also listen to route changes here for loader on navigation
//     const timer = setTimeout(() => setLoading(false), 3000); // fallback in case progress is fast
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <>
//       {loading && <Loader onFinish={() => setLoading(false)} />}
//       <AnimatePresence mode="wait">
//         {!loading && (
//           <motion.div
//             key="page"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             {children}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }
