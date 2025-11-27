import { BentoGrid, BentoGridItem, BentoGridVideoItem } from "../ui/bento-grid";
import { Github, Star, GitFork, Code2 } from "lucide-react"; // Agregué Code2
import { getGithubRepos } from "@/lib/github";

export async function Projects() {
  const repos = await getGithubRepos();

  // Función auxiliar para generar el encabezado elegante
  const createRepoHeader = (repo: any) => (
    <div className="w-full h-full flex items-end justify-start p-4 relative overflow-hidden">
       {/* Fondo con patrón de puntos sutil para dar textura */}
       <div className="absolute inset-0 bg-neutral-100 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50" />
       
       {/* Barra de estado flotante */}
       <div className="relative z-10 flex gap-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-neutral-100">
          {repo.language ? (
            <span className="flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
              <span className={`w-2 h-2 rounded-full ${getLanguageColor(repo.language)}`}/> 
              {repo.language}
            </span>
          ) : (
             <span className="flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
              <Code2 className="w-3 h-3"/> Code
            </span>
          )}
          <div className="w-px h-4 bg-neutral-200"></div> {/* Separador */}
          <span className="flex items-center gap-1 text-xs text-neutral-500 font-medium"><Star className="w-3 h-3 mb-[1px]"/> {repo.stargazers_count}</span>
          <span className="flex items-center gap-1 text-xs text-neutral-500 font-medium"><GitFork className="w-3 h-3 mb-[1px]"/> {repo.forks_count}</span>
       </div>
    </div>
  );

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

      <BentoGrid className="max-w-5xl mx-auto">
        
        {/* REPO DESTACADO (King Burger) */}
        {repos[0] && (
            <BentoGridItem
               title={<span className="text-xl font-bold">{repos[0].name}</span>}
               // Si no hay descripción, no mostramos el texto feo "Sin descripción"
               description={repos[0].description ? repos[0].description : null} 
               icon={<Github className="h-5 w-5 text-neutral-800" />}
               // Usamos la nueva función de header
               header={createRepoHeader(repos[0])}
               className="md:col-span-2"
            />
        )}

        {/* VIDEO TIKTOK */}
        <BentoGridVideoItem 
            title="App King Burger - Mobile Demo"
            videoSrc="/videos/SistemaKingBurgerMobile.mp4"
            className="md:row-span-2" 
        />

        {/* RESTO DE REPOS */}
        {repos.slice(1, 4).map((repo: any) => (
           <BentoGridItem
            key={repo.id}
            title={<span className="text-lg font-bold">{repo.name}</span>}
            description={repo.description ? repos[repo.description] : null}
            icon={<Github className="h-5 w-5 text-neutral-800" />}
            header={createRepoHeader(repo)}
          />
        ))}

      </BentoGrid>
    </section>
  );
}

// Función simple para dar color al puntito según el lenguaje
function getLanguageColor(language: string | null) {
    if (!language) return "bg-neutral-400";
    const lang = language.toLowerCase();
    if (lang === 'typescript') return "bg-blue-500";
    if (lang === 'javascript') return "bg-yellow-400";
    if (lang === 'java') return "bg-orange-500";
    if (lang === 'css') return "bg-pink-500";
    if (lang === 'html') return "bg-red-500";
    return "bg-neutral-800"; // Color por defecto
}