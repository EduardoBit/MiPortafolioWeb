"use client";
import { motion } from "framer-motion";

export const Navbar = () => {
  const navItems = [
    { name: "Inicio", link: "#inicio" },
    { name: "Sobre mí", link: "#sobre-mi" },
    { name: "Proyectos", link: "#proyectos" },
    { name: "Contacto", link: "#contacto" },
  ];

  return (
    <motion.nav
      initial={{ y: -100, x: "-50%", opacity: 0 }}
      animate={{ y: 0, x: "-50%", opacity: 1 }}
      transition={{ duration: 0.5 }}

      className="fixed top-4 left-1/2 z-50 bg-white/80 backdrop-blur-md border border-neutral-200 rounded-full shadow-sm py-3 px-5 flex items-center justify-center gap-3 md:gap-6 w-max max-w-[90%]"
    >
      {navItems.map((item) => (
        <a
          key={item.name}
          href={item.link}
          className="text-xs md:text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors relative whitespace-nowrap"
        >
          {item.name}
        </a>
      ))}
    </motion.nav>
  );
};