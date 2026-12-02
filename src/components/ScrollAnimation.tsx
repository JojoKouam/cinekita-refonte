"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ScrollAnimationProps {
  children: ReactNode;
  delay?: number;
}

export default function ScrollAnimation({ children, delay = 0 }: ScrollAnimationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }} // Départ : invisible et décalé vers le bas
      whileInView={{ opacity: 1, y: 0 }} // Arrivée : visible et à sa place
      viewport={{ once: true, margin: "-100px" }} // S'active une seule fois quand l'élément entre dans l'écran
      transition={{ duration: 0.8, delay: delay, ease: "easeOut" }} // Douceur de l'animation
    >
      {children}
    </motion.div>
  );
}