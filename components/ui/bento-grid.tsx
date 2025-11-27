"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto px-4",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
  onClick,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
  onClick?: () => void;
}) => {
  return (
    <motion.div
      whileHover={{ y: -5 }} // Elevación suave
      className={cn(
        // FONDO BLANCO PURO con borde muy sutil y sombra suave
        "row-span-1 rounded-2xl group/bento shadow-sm hover:shadow-xl transition duration-300",
        "bg-white border border-neutral-200 justify-between flex flex-col space-y-4 p-5 cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      <div className="flex flex-1 w-full h-full min-h-24 rounded-xl bg-neutral-50 overflow-hidden border border-neutral-100">
        {header}
      </div>
      
      <div className="group-hover/bento:translate-x-1 transition duration-200">
        <div className="flex items-center gap-2 mb-2 text-neutral-800">
             {icon}
             <div className="font-bold text-neutral-800 text-lg">
              {title}
            </div>
        </div>
        <div className="font-normal text-neutral-500 text-sm leading-relaxed">
          {description}
        </div>
      </div>
    </motion.div>
  );
};

export const BentoGridVideoItem = ({
  title,
  videoSrc,
  className,
}: {
  title: string;
  videoSrc: string;
  className?: string;
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={cn(
        "row-span-1 md:row-span-2 rounded-2xl group/video relative overflow-hidden shadow-sm hover:shadow-2xl transition duration-300 border border-neutral-200",
        className
      )}
    >
      {/* Video de fondo */}
      <video
        src={videoSrc}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover/video:opacity-100 transition-opacity"
      />
      
      {/* Overlay oscuro para leer el texto */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end">
        <div className="transform translate-y-4 group-hover/video:translate-y-0 transition-transform duration-300">
           <div className="flex items-center gap-2 text-white/80 mb-2">
               {/* Icono TikTok SVG */}
               <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
               <span className="text-xs font-medium uppercase tracking-wider">TikTok Viral</span>
           </div>
           <h3 className="text-white font-bold text-xl leading-tight">{title}</h3>
        </div>
      </div>
    </motion.div>
  );
};