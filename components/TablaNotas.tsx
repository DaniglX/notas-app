import Link from "next/link";
import type { Nota } from "@/lib/notas";

function formatearFecha(fecha: Date) {
    return fecha.toLocaleDateString("es-MX", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "America/Mexico_City", // así no cambia de día en un servidor en UTC
    });
}

export function TablaNotas({ notas }: { notas: Nota[] }) {
    if (notas.length === 0) {
        return <p className="mt-4 text-zinc-500">Aún no tienes notas.</p>;
    }

    return (
        <>
            {/* Tarjetas: solo en pantallas pequeñas */}
            <ul className="mt-4 flex flex-col gap-3 md:hidden">
                {notas.map((nota) => (
                    <li key={nota.id} className="break-words rounded-lg border p-4">
                        <Link href={`/notas/${nota.id}`} className="font-medium">
                            {nota.titulo}
                        </Link>
                        <p className="mt-1 line-clamp-2 text-zinc-500">{nota.contenido}</p>
                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm text-zinc-500">{formatearFecha(nota.creadaEn)}</p>
                            {/* Reto 2: acciones por nota */}
                            <div className="flex gap-3 text-sm">
                                <Link href={`/notas/${nota.id}/editar`} className="underline">
                                    Editar
                                </Link>
                                <Link href={`/notas/${nota.id}/borrar`} className="text-red-600 underline">
                                    Borrar
                                </Link>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>

            {/* Tabla: desde md (768px) en adelante */}
            <div className="mt-4 hidden overflow-hidden rounded-lg border md:block">
                <table className="w-full table-fixed text-left">
                    <caption className="sr-only">Lista de notas</caption>
                    <thead className="bg-zinc-100 text-sm dark:bg-zinc-900">
                        <tr>
                            <th scope="col" className="w-1/4 px-4 py-3 font-semibold">Título</th>
                            <th scope="col" className="px-4 py-3 font-semibold">Contenido</th>
                            <th scope="col" className="w-28 px-4 py-3 font-semibold">Fecha</th>
                            <th scope="col" className="w-32 px-4 py-3 font-semibold">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {notas.map((nota) => (
                            <tr key={nota.id} className="border-t hover:bg-zinc-50 dark:hover:bg-zinc-900">
                                <td className="truncate px-4 py-3 font-medium">
                                    <Link href={`/notas/${nota.id}`}>{nota.titulo}</Link>
                                </td>
                                <td className="truncate px-4 py-3 text-zinc-500">{nota.contenido}</td>
                                <td className="px-4 py-3 text-sm text-zinc-500">
                                    {formatearFecha(nota.creadaEn)}
                                </td>
                                <td className="px-4 py-3 text-sm">
                                    <Link href={`/notas/${nota.id}/editar`} className="mr-3 underline">
                                        Editar
                                    </Link>
                                    <Link href={`/notas/${nota.id}/borrar`} className="text-red-600 underline">
                                        Borrar
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
}