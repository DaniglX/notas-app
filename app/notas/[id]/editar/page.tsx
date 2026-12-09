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
            key={`${nota.id}-${nota.titulo}-${nota.contenido}`} // Reto 2 de la 5a: al cambiar de nota, el formulario empieza limpio
            nota={{ id: nota.id, titulo: nota.titulo, contenido: nota.contenido }}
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