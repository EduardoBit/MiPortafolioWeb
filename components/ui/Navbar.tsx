"use client";
import { motion } from "framer-motion";

export const Navbar = () => {
  // Definimos los nombres y sus destinos
  const navItems = [
    { name: "Inicio", link: "#inicio" },
    { name: "Sobre mí", link: "#sobre-mi" },
    { name: "Proyectos", link: "#proyectos" },
    { name: "Contacto", link: "#contacto" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-6 inset-x-0 max-w-fit mx-auto z-50 bg-white/80 backdrop-blur-md border border-neutral-200 rounded-full shadow-sm py-3 px-6 flex justify-center items-center gap-6"
    >
      {navItems.map((item) => (
        <a
          key={item.name}
          href={item.link}
          className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors relative hover:font-semibold"
        >
          {item.name}
        </a>
      ))}
    </motion.nav>
  );
};