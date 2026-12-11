import { motion } from "framer-motion";

// Design 2: one subtle fade-up, short and quick.
export default function ScrollReveal({ children, delay = 0, className, once = true }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-40px" }}
      transition={{ duration: 0.35, delay: Math.min(delay, 0.15), ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
