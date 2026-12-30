"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
//hooks
import useScrollProgress from "@/hooks/useScrollProgress";

//variants
const variants = {
  hidden: { opacity: 0 },
  enter: { opacity: 1 },
};
// The first page is visible straight from the HTML; only later pages fade in
let firstPageShown = false;

const Template = ({ children }) => {
  useEffect(() => {
    firstPageShown = true;
  }, []);
  const completion = useScrollProgress();
  return (
    <>
      <motion.div
        variants={variants}
        initial={firstPageShown ? "hidden" : false}
        animate="enter"
        transition={{ type: "linear", delay: 0.2, duration: 0.4 }}
      >
        {children}
      </motion.div>
      <span
        style={{ transform: ` translateY(${completion - 100}%)` }}
        className="fixed z-50 bg-primary w-1 top-0 right-0 bottom-0 transition-all duration-700 "
      ></span>
      {/* <div className="h-[4000px]"></div> */}
    </>
  );
};
export default Template;
