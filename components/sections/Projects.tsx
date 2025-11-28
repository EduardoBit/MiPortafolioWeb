import { BentoGrid, BentoGridItem} from "../ui/bento-grid";
import { Github, Star, GitFork, Code2, Quote } from "lucide-react";
import { getGithubRepos } from "@/lib/github";

//COMENTARIOS PERSONALIZADOS
const personalComments: Record<string, string> = {
  "king-burger": "Este fue mi mayor desafío. Integré pasarela de pagos real y gestión de roles complejos.",
  "chat-servidor": "Aquí aprendí la diferencia entre HTTP y WebSockets para comunicación bidireccional.",
  "MiPortafolioWeb": "Construido con Next.js 15 y la nueva versión Alpha de Tailwind v4.",
  "chat-cliente": "Aquí aprendí a diseñar un chat responsivo y a subirlo a la nube. Ingresa a http://149.130.176.140",
  "PaginaWeb": "Bases de HTML y CSS.",
};

const AnimatedHeader = ({ repo }: { repo: any }) => {
  return (
    // 1. El contenedor principal con overflow-hidden
    <div className="w-full h-full flex items-end justify-start p-4 relative overflow-hidden group-hover/bento:scale-105 transition-transform duration-500">
       
       {/* 2. CAPA DE ANIMACIÓN DE FONDO (El truco) */}
       {/* Creamos formas borrosas de colores que se mueven lentamente */}
       <div className="absolute inset-0 bg-[#F9F9F7] opacity-50"></div>
       <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] animate-slow-spin opacity-30 mix-blend-multiply filter blur-3xl bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 rounded-full"></div>
       <div className="absolute -bottom-[50%] -right-[50%] w-[200%] h-[200%] animate-slow-spin animate-reverse opacity-30 mix-blend-multiply filter blur-3xl bg-gradient-to-r from-yellow-200 via-green-200 to-teal-200 rounded-full"></div>
       
       {/* 3. Patrón de cuadrícula técnico encima para dar textura */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px]"></div>

       {/* 4. Barra de estado (Píldora) */}
       <div className="relative z-10 flex gap-3 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm border border-neutral-100 items-center">
          {repo.language ? (
            <span className="flex items-center gap-1.5 text-xs font-bold text-neutral-800">
              <span className={`w-2 h-2 rounded-full ${getLanguageColor(repo.language)} shadow-sm`}/> 
              {repo.language}
            </span>
          ) : (
             <span className="flex items-center gap-1.5 text-xs font-bold text-neutral-800">
              <Code2 className="w-3 h-3"/> Code
            </span>
          )}
          <div className="w-px h-3 bg-neutral-300"></div> 
          <span className="flex items-center gap-1 text-xs text-neutral-600 font-semibold"><Star className="w-3 h-3 mb-[1px]"/> {repo.stargazers_count}</span>
          <div className="w-px h-3 bg-neutral-300"></div>
          <span className="flex items-center gap-1 text-xs text-neutral-600 font-semibold"><GitFork className="w-3 h-3 mb-[1px]"/> {repo.forks_count}</span>
       </div>
    </div>
  );
};

export async function Projects() {
  const repos = await getGithubRepos();
  return (
    <section id="proyectos" className="py-24 w-full relative z-20 px-4">
      <div className="text-center mb-16 px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-6 tracking-tight">
          Código & Proyectos
        </h2>
        <p className="text-neutral-500 text-lg max-w-2xl mx-auto">
          Selección de mis últimos trabajos en desarrollo web y software.
        </p>
      </div>

      <BentoGrid className="max-w-5xl mx-auto mb-24">
        {repos.map((repo: any, i: number) => (
           <BentoGridItem
            key={repo.id}
            title={<span className="text-lg font-bold text-neutral-900">{repo.name}</span>}
            description={repo.description ? <span className="text-neutral-600">{repo.description}</span> : null}
            icon={<Github className="h-5 w-5 text-neutral-900" />}
            header={<AnimatedHeader repo={repo} />}
            comment={personalComments[repo.name]} 
            className={i === 0 ? "md:col-span-2" : ""}
          />
        ))}
      </BentoGrid>
    </section>
  );
}

// Función simple para dar color según el lenguaje
function getLanguageColor(language: string | null) {
    if (!language) return "bg-neutral-400";
    const lang = language.toLowerCase();
    if (lang === 'typescript') return "bg-blue-600";
    if (lang === 'javascript') return "bg-yellow-500";
    if (lang === 'java') return "bg-red-600";
    if (lang === 'css') return "bg-indigo-500";
    if (lang === 'html') return "bg-orange-600";
    if (lang === 'python') return "bg-green-600";
    return "bg-neutral-800";
}