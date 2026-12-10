import { Suspense } from "react";
import { notFound } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import { FormularioEditarNota } from "@/components/FormularioEditarNota";

async function Editar({
    params,
}: {
    params: PageProps<"/notas/[id]/editar">["params"];
}) {
    const { id } = await params;
    const nota = await obtenerNota(Number(id));
    if (!nota) notFound(); // /notas/999/editar y /notas/abc/editar

    return (
        <FormularioEditarNota
            // key: cambia si cambia la nota o su contenido → React crea un formulario nuevo
            // (no arrastra errores de otra nota ni muestra datos viejos tras editar)
            key={`${nota.id}-${nota.titulo}-${nota.contenido}-${nota.latitud}-${nota.longitud}`}
            nota={{
                id: nota.id,
                titulo: nota.titulo,
                contenido: nota.contenido,
                latitud: nota.latitud,
                longitud: nota.longitud,
            }}
        />
    );
}

export default function EditarNotaPage({ params }: PageProps<"/notas/[id]/editar">) {
    return (
        <main className="p-4 md:p-8">
            <h1 className="text-3xl font-bold">Editar nota</h1>
            <Suspense fallback={<p className="mt-4">Cargando nota...</p>}>
                <Editar params={params} />
            </Suspense>
        </main>
    );
}