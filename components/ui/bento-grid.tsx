"use client";
import { useState, useRef } from "react";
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
  comment,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
  onClick?: () => void;
  comment?: string;
}) => {
  // Lógica del Spotlight
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const div = divRef.current;
    const rect = div.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <motion.div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -5 }}
      className={cn(
        // Agregamos 'relative overflow-hidden' para contener el brillo
        "row-span-1 rounded-2xl group/bento shadow-sm hover:shadow-xl transition duration-300 bg-white border border-neutral-200 justify-between flex flex-col space-y-4 p-5 cursor-pointer relative overflow-hidden",
        className
      )}
      onClick={onClick}
    >
      {/* --- EL FOCO DE LUZ --- */}
      <div
        className="pointer-events-none absolute -inset-px transition duration-300 opacity-0 group-hover/bento:opacity-100 z-10"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(0,0,0,0.06), transparent 40%)`,
        }}
      />
      
      {/* Contenido de la tarjeta */}
      <div className="relative z-20 flex flex-col h-full justify-between">
          <div className="flex flex-1 w-full h-full min-h-24 rounded-xl bg-neutral-50 overflow-hidden border border-neutral-100 mb-4">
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
            {comment && (
                <div className="mt-3 pt-3 border-t border-neutral-100 flex gap-2">
                    {/* Icono de comillas pequeño */}
                    <svg className="w-4 h-4 text-neutral-400 min-w-[16px]" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.896 14.321 15.2936 14.9271 13.9113C15.5332 12.529 16.5936 11.2336 18.1079 10.0249L18.4124 10.3294C17.6536 10.7416 17.0655 11.2467 16.6479 11.8446C16.2303 12.4426 16.0215 13.0649 16.0215 13.7111V21H14.017ZM5.01633 21L5.01633 18C5.01633 16.896 5.31998 15.2936 5.9261 13.9113C6.53221 12.529 7.59258 11.2336 9.10689 10.0249L9.41139 10.3294C8.65259 10.7416 8.06447 11.2467 7.64687 11.8446C7.22927 12.4426 7.02047 13.0649 7.02047 13.7111V21H5.01633Z" /></svg>
                    
                    <p className="text-xs text-neutral-500 font-medium italic">
                        {comment}
                    </p>
                </div>
            )}
          </div>
      </div>
    </motion.div>
  );
};
