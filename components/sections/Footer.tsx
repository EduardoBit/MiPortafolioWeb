"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

export const Footer = () => {
  const [copied, setCopied] = useState(false);
  const email = "francueva30@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

return (
    <footer id="contacto" className="w-full py-20 px-4 bg-neutral-900 text-[#F9F9F7]">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        
        <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8">
          ¿Creamos algo?
        </h2>
        
        <p className="text-neutral-400 text-xl mb-12 max-w-lg">
          Siempre abierto a discutir nuevos proyectos, ideas o simplemente hablar de tecnología.
        </p>

        {/* Botón interactivo de Email */}
        <button 
          onClick={handleCopy}
          className="group flex items-center gap-3 text-2xl md:text-4xl border-b border-neutral-600 pb-2 hover:border-white transition-all cursor-pointer"
        >
          <span className="group-hover:text-white transition-colors text-neutral-300">
            {email}
          </span>
          <div className="bg-neutral-800 p-2 rounded-full group-hover:bg-white group-hover:text-black transition-all">
             {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
          </div>
        </button>
        {copied && <span className="text-green-500 text-sm mt-2">¡Copiado al portapapeles!</span>}

         <div className="flex gap-8 mt-16 text-sm text-neutral-500 font-medium uppercase tracking-widest">
            <a href="https://www.linkedin.com/in/eduardo-franklin-cueva-carpio-862b2a27b/" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="https://github.com/EduardoBit" className="hover:text-white transition-colors">GitHub</a>
            <a href="#" className="hover:text-white transition-colors">TikTok</a>
        </div>

        <div className="mt-20 text-neutral-700 text-xs">
            © 2025 Tu Nombre. Ingeniería de Sistemas.
        </div>
      </div>
    </footer>
  );
};
