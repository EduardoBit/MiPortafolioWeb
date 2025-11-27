"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Calendar } from "lucide-react";

export const Education = () => {
  return (
    <section id="formacion" className="py-24 w-full bg-[#F9F9F7] relative">
      <div className="max-w-4xl mx-auto px-4">
        
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 flex items-center gap-3"
        >
            <div className="p-3 bg-white rounded-xl shadow-sm border border-neutral-200">
                <GraduationCap className="w-6 h-6 text-neutral-800" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 tracking-tight">
              Formación Académica
            </h2>
        </motion.div>

        <div className="relative border-l border-neutral-300 ml-4 md:ml-6 space-y-12">
            
            {/* ITEM 1: La Universidad (Actual) */}
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-8 md:pl-12"
            >
                {/* Puntito del timeline */}
                <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-neutral-800 ring-4 ring-[#F9F9F7]" />
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h3 className="text-xl font-bold text-neutral-900">Ingeniería de Sistemas</h3>
                    <div className="flex items-center gap-2 text-sm font-medium text-neutral-500 bg-white px-3 py-1 rounded-full border border-neutral-200 w-fit mt-2 sm:mt-0">
                        <Calendar className="w-3 h-3" />
                        <span>2025 - Presente (VI Ciclo)</span>
                    </div>
                </div>
                
                <div className="text-neutral-600 font-medium mb-4">Universidad Tecnológica del Perú</div>
                
                <p className="text-neutral-500 mb-4 max-w-2xl leading-relaxed">
                    Enfocado en el desarrollo de software escalable y arquitectura de sistemas. 
                    Actualmente cursando el sexto ciclo con promedio ponderado destacado.
                </p>

                {/* Materias Clave  */}
                <div className="flex flex-wrap gap-2">
                    {["Estructura de Datos", "Base de Datos", "Ingeniería de Software", "JavaSript Avanzado", "Desarrollo Web"].map((tag) => (
                        <span key={tag} className="text-xs font-medium text-neutral-600 bg-neutral-200/50 px-2 py-1 rounded-md border border-neutral-200">
                            {tag}
                        </span>
                    ))}
                </div>
            </motion.div>

            {/* Certificaciones o Cursos Extra */}
             <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="relative pl-8 md:pl-12"
            >
                <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-neutral-400 ring-4 ring-[#F9F9F7]" />
                
                <h3 className="text-xl font-bold text-neutral-900">Desarrollo Web Full Stack</h3>
                <div className="text-neutral-600 font-medium mb-2">Autodidacta / Cursos Online</div>
                <p className="text-neutral-500 mb-4 text-sm">
                    Complemento mi formación universitaria con tecnologías modernas del mercado.
                </p>
                <div className="flex flex-wrap gap-2">
                     <span className="flex items-center gap-1 text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-md border border-blue-100">
                        <BookOpen className="w-3 h-3" /> Next.js & React
                    </span>
                    <span className="flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md border border-green-100">
                        <BookOpen className="w-3 h-3" /> Spring Boot
                    </span>
                </div>
            </motion.div>

        </div>
      </div>
    </section>
  );
};