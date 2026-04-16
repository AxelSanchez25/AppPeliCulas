import Tarjetapeli from "./Tarjetapeli";
import { AppPeliculas } from "@/lib/tmdbApi";



export default async function ContenedorPelisFamosas() {
    const peliculasA = await AppPeliculas();
    console.log(peliculasA)
    return (
        <article className="grid grid-cols-3 gap-10">
            {peliculasA?.results?.map(peli => (
                <Tarjetapeli key={peli.id} peli={peli} />
            ))}
        </article>
    )
}

