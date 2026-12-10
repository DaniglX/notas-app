import { Suspense } from "react";
import { notFound } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import Link from "next/link";
async function Detalle({
    params,
}: {
    params: PageProps<"/notas/[id]">["params"];
}) {
    const { id } = await params;
    const nota = await obtenerNota(Number(id));
    if (!nota) {
        notFound();
    }
    return (
        <>
            <h1 className="text-3xl font-bold">{nota.titulo}</h1>
            <p className="mt-2">{nota.contenido}</p>
            <p className="mt-2 text-sm text-zinc-500">
                {nota.creadaEn.toLocaleDateString("es-MX", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "America/Mexico_City",
                })}
            </p>

            {/* Etapa 6a: ubicación guardada, con enlace al mapa */}
            {nota.latitud !== null && nota.longitud !== null && (
                <p className="mt-2 text-sm">
                    📍{" "}
                    <a
                        href={`https://www.openstreetmap.org/?mlat=${nota.latitud}&mlon=${nota.longitud}#map=17/${nota.latitud}/${nota.longitud}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                    >
                        {nota.latitud.toFixed(5)}, {nota.longitud.toFixed(5)} (ver en mapa)
                    </a>
                </p>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
                <Link
                    href={`/notas/${nota.id}/editar`}
                    className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                    Editar
                </Link>
                <Link
                    href={`/notas/${nota.id}/borrar`}
                    className="rounded border border-red-600 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
                >
                    Borrar
                </Link>
                <Link href="/notas" className="px-4 py-2 underline">
                    Volver
                </Link>
            </div>
        </>
    );
}
export default function NotaPage({ params }: PageProps<"/notas/[id]">) {
    return (
        <main className="break-words p-4 md:p-8">
            <Suspense fallback={<p>Cargando nota...</p>}>
                <Detalle params={params} />
            </Suspense>
        </main>
    );
}
