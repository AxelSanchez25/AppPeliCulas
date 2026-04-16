import { cache } from "react"

export async function AppPeliculas() {
    const URL = `https://api.themoviedb.org/3/movie/popular?api_key=${process.env.API_KEY}`
    const res = await fetch(URL)
    const data = await res.json()
    console.log(data)
    return data
}


// Trae los videos de las pelis
export async function fetchPeliTrailer(idPeli) {
    try {
        const res = await fetch(
            `https://api.themoviedb.org/3/movie/${idPeli}?api_key${process.env.API_KEY}&append_to_response=videos`,

        )
        if (!res.ok) {
            throw new Error(`Error:${res.status}`)
        }
        const data = await res.json()
        console.log(data)
        const allTrailers = data.videos.results
        const trailer = allTrailers.find(
            (video) => video.type === "Trailer" && video.site === "Youtube",
        )
        return trailer
    } catch (error) {
        console.log("Error en la petición:", error)
    }
}


// Búsqueda de películas
export async function fetchBusqueda(query) {
  try {
    // Punto de aprendizaje: encodeURIComponent para que los caracteres especiales (espacios, acentos) no rompan la URL.
    const res = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${process.env.API_KEY}&query=${encodeURIComponent(query)}&language=es-ES`
    );
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    const data = await res.json();
    console.log(data) // Siempre nos va a dar 20 resultados como máximo
    return data; // { results: [], total_results: N, ... }
  } catch (error) {
    console.error("Error en la búsqueda:", error);
  }
}
