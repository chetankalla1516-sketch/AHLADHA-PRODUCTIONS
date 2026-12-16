import { motion, type HTMLMotionProps } from "framer-motion";
import * as React from "react";

// Reusable animation variants
export const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, },
  },
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, },
  },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, },
  },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, },
  },
};

// Page transition variants
export const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

// Helper to create motion div with fadeInUp
export const MotionFadeIn = ({
  children,
  className,
  ...props
}: {
  children?: React.ReactNode;
  className?: string;
} & HTMLMotionProps<"div">) => (
  <motion.div
    variants={fadeInUp}
    initial="hidden"
    animate="visible"
    className={className}
    {...props}
  >
    {children}
  </motion.div>
);

// Helper to create motion div with stagger
export const MotionStagger = ({
  children,
  className,
  ...props
}: {
  children?: React.ReactNode;
  className?: string;
} & HTMLMotionProps<"div">) => (
  <motion.div
    variants={staggerContainer}
    initial="hidden"
    animate="visible"
    className={className}
    {...props}
  >
    {children}
  </motion.div>
);

// Helper for staggered child items
export const MotionItem = ({
  children,
  className,
  ...props
}: {
  children?: React.ReactNode;
  className?: string;
} & HTMLMotionProps<"div">) => (
  <motion.div
    variants={staggerItem}
    initial="hidden"
    animate="visible"
    className={className}
    {...props}
  >
    {children}
  </motion.div>
);

export { motion };

