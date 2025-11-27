"use client";

import { motion } from "framer-motion";
import { Code2, Server, Smartphone } from "lucide-react";

export const About = () => {
  return (
    <section id="sobre-mi" className="py-32 w-full bg-white border-y border-neutral-100 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
        
        {/* Columna 1: Texto Editorial */}
        <div className="space-y-8 relative z-10">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tighter text-neutral-900"
          >
            Más que código, <br/>
            <span className="text-neutral-400 italic font-serif">arquitectura.</span>
          </motion.h2>

          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="text-neutral-600 text-lg md:text-xl leading-relaxed space-y-6 font-light"
          >
            <p>
              Empecé con la curiosidad de cómo funcionaban las cosas por dentro. Hoy, diseño sistemas complejos que gestionan negocios enteros.
            </p>
            <p>
              Mi especialidad es el punto medio entre un <strong className="font-medium text-neutral-900">Backend robusto</strong> (Java, Spring Boot, Bases de datos) y un <strong className="font-medium text-neutral-900">Frontend fluido</strong> (React, Next.js).
            </p>
            <p>
              Actualmente estoy construyendo productos propios y documentando mi proceso de aprendizaje en público para inspirar a otros desarrolladores.
            </p>
          </motion.div>

          {/* Estadísticas / Datos rápidos */}
          <div className="flex gap-8 pt-6 border-t border-neutral-100">
            <div>
                <h4 className="text-4xl font-bold text-neutral-900">+4</h4>
                <p className="text-sm text-neutral-500 uppercase tracking-wide mt-1">Proyectos</p>
            </div>
            <div>
                <h4 className="text-4xl font-bold text-neutral-900">24/7</h4>
                <p className="text-sm text-neutral-500 uppercase tracking-wide mt-1">Curiosidad</p>
            </div>
          </div>
        </div>

        {/* Columna 2: Visual Abstracto (Representando tu mente lógica) */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="relative h-[500px] w-full bg-neutral-100 rounded-2xl overflow-hidden shadow-2xl shadow-neutral-200/50 flex items-center justify-center group"
        >
            {/* Si tienes una foto tuya profesional, ponla aquí con <Image /> */}
            {/* Si no, usa este diseño gráfico que representa tu stack: */}
            
            <div className="absolute inset-0 bg-grid-black/[0.05] -z-0" />
            
            <div className="grid grid-cols-2 gap-4 p-8 w-full max-w-sm relative z-10 transform group-hover:scale-105 transition-transform duration-500">
                <div className="bg-white p-6 rounded-2xl shadow-sm flex flex-col items-center gap-3">
                    <Server className="w-8 h-8 text-neutral-800" />
                    <span className="font-bold text-sm">Backend</span>
                </div>
                <div className="bg-neutral-900 p-6 rounded-2xl shadow-sm flex flex-col items-center gap-3 mt-8">
                    <Code2 className="w-8 h-8 text-white" />
                    <span className="font-bold text-sm text-white">Frontend</span>
                </div>
                <div className="bg-neutral-200 p-6 rounded-2xl shadow-sm flex flex-col items-center gap-3">
                    <Smartphone className="w-8 h-8 text-neutral-800" />
                    <span className="font-bold text-sm">Mobile</span>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm flex flex-col items-center gap-3 -mt-8">
                    <div className="w-8 h-8 rounded-full border-2 border-neutral-900 flex items-center justify-center font-bold">TS</div>
                    <span className="font-bold text-sm">Logic</span>
                </div>
            </div>

            {/* Círculo decorativo de fondo */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-neutral-200/50 rounded-full blur-3xl -z-10" />
        </motion.div>

      </div>
    </section>
  );
};