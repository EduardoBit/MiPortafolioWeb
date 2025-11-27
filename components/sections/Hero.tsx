"use client";

import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section id="inicio" className="h-[80vh] w-full flex flex-col justify-center items-center relative overflow-hidden">
      <div className="z-10 text-center px-4 max-w-4xl">
        
        {/* Etiqueta pequeña superior */}
        <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-neutral-200 bg-white/50 backdrop-blur-sm text-neutral-600 text-sm font-medium shadow-sm"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
        </span>
        Estudiante de Ing. de Sistemas (VI Ciclo)
      </motion.div>

        {/* Título Principal */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-8xl font-bold tracking-tighter text-neutral-900 mb-6"
        >
          Ingeniero <span className="text-neutral-400 font-light">de Software</span> Full-Stack.
        </motion.h1>
        
        {/* Descripción */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-4 text-neutral-600 max-w-lg mx-auto text-lg md:text-xl leading-relaxed font-light"
        >
          Diseño y construyo experiencias digitales minimalistas que fusionan ingeniería y arte.
        </motion.p>
        
        {/* Botones de acción */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-8 flex gap-4 justify-center"
        >
            <a href="#proyectos" className="px-8 py-3 rounded-full bg-neutral-900 text-white font-medium hover:bg-neutral-800 transition-colors shadow-lg shadow-neutral-900/20">
                Ver Portafolio
            </a>
            <a 
                href="/cv.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-3 rounded-full border border-neutral-300 text-neutral-600 font-medium hover:bg-neutral-100 transition-colors bg-white flex items-center gap-2"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                Descargar CV
            </a>
        </motion.div>
      </div>
      
      {/* Fondo decorativo sutil (Grid) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10 pointer-events-none" />
    </section>
  );
};