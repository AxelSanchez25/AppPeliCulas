import Image from "next/image";

export default function Tarjetapeli({ peli }) {
    return (
        <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">

            {/* Imagen */}
            <div className="relative">
                <Image className="rounded-2xl" src={`https://image.tmdb.org/t/p/w500/${peli.poster_path}`} width="500" height="500" alt="Tremenda peli" />
            </div>

            {/* Contenido */}
            <div className="p-4">
                <h2 className="text-white text-lg font-semibold truncate">{peli.title} </h2>

                <p className="text-gray-400 text-sm mt-1">fdfdfdf</p>

                <p className="text-gray-300 text-sm mt-2 line-clamp-3">  dfdfdfd </p>

                {/* Rating + botón */}
                <div className="flex items-center justify-between mt-4">
                    <span className="text-yellow-400 font-bold">  fdfdfdfd </span>

                    <button className="bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1 rounded-lg">  Ver más </button>
                </div>
            </div>
        </div>
    );
}