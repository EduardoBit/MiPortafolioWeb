export async function getGithubRepos() {
  const username = "EduardoBit"; 
  
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
      { next: { revalidate: 3600 } } // Actualiza los datos cada 1 hora (cache)
    );

    if (!res.ok) throw new Error("Error al obtener repositorios");

    const repos = await res.json();
    return repos; // Devuelve la lista de repos
  } catch (error) {
    console.error(error);
    return []; // Si falla, devuelve array vacío para no romper la página
  }
}