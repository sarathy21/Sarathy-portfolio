"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface EditorialRuleProps {
  className?: string;
  animated?: boolean;
}

/** 1px structural divider matching THE REQUEST border token (#DCDFEC). */
export function EditorialRule({
  className,
  animated = true,
}: EditorialRuleProps) {
  const prefersReducedMotion = useReducedMotion();

  if (!animated || prefersReducedMotion) {
    return <div className={cn("h-px w-full bg-[#DCDFEC]", className)} />;
  }

  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn("h-px w-full bg-[#DCDFEC] origin-left", className)}
    />
  );
}
