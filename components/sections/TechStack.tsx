"use client";

import { motion } from "framer-motion";

const techs = [
  "React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "Framer Motion", "Git", "SQL", "Spring Boot", "Java"
];

export const TechStack = () => {
  return (
    <section className="py-10 border-y border-neutral-200 bg-white/50 overflow-hidden relative">
      <div className="flex">
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex flex-nowrap whitespace-nowrap"
        >
          {/* Repetimos la lista 2 veces para el efecto infinito */}
          {[...techs, ...techs].map((tech, index) => (
            <div
              key={index}
              className="text-4xl md:text-6xl font-bold text-neutral-200 px-8 uppercase tracking-tighter hover:text-neutral-900 transition-colors cursor-default"
            >
              {tech}
            </div>
          ))}
        </motion.div>
      </div>
      
      {/* Degradados laterales para suavizar la entrada/salida */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#F9F9F7] to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#F9F9F7] to-transparent z-10" />
    </section>
  );
};