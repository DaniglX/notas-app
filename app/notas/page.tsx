import { Suspense } from "react";
import Link from "next/link";
import { obtenerNotas } from "@/lib/notas";
import { TablaNotas } from "@/components/TablaNotas";
import { BuscadorNotas } from "@/components/BuscadorNotas";

// searchParams (?q=...) es una promesa, igual que params:
// se espera dentro de un componente envuelto en Suspense.
async function ListaNotas({
    searchParams,
}: {
    searchParams: PageProps<"/notas">["searchParams"];
}) {
    const { q } = await searchParams;
    const busqueda = typeof q === "string" ? q.trim() : "";
    const notas = await obtenerNotas(busqueda);

    if (busqueda && notas.length === 0) {
        return <p className="mt-4 text-zinc-500">No se encontraron notas para «{busqueda}».</p>;
    }

    return (
        <>
            {/* Reto: contador de coincidencias */}
            {busqueda && (
                <p className="mt-4 text-sm text-zinc-500">
                    {notas.length} {notas.length === 1 ? "nota" : "notas"}
                </p>
            )}
            <TablaNotas notas={notas} />
        </>
    );
}

export default function NotasPage({ searchParams }: PageProps<"/notas">) {
    return (
        <main className="p-4 md:p-8">
            <h1 className="text-3xl font-bold">Mis notas</h1>
            <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link
                    href="/notas/nueva"
                    className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                    Nueva nota
                </Link>
                {/* useSearchParams necesita su propio Suspense con Cache Components */}
                <Suspense
                    fallback={
                        <input disabled placeholder="Buscar notas..." className="min-w-0 flex-1 rounded border p-2" />
                    }
                >
                    <BuscadorNotas />
                </Suspense>
            </div>
            <Suspense fallback={<p className="mt-4">Cargando notas...</p>}>
                <ListaNotas searchParams={searchParams} />
            </Suspense>
        </main>
    );
}
