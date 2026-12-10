"use client";

import { useActionState } from "react";
import Link from "next/link";
import { editarNotaAction, type EstadoFormulario } from "@/app/notas/actions";
import { BotonUbicacion } from "@/components/BotonUbicacion";

type Props = {
    // Solo los datos necesarios: todo lo que recibe un Client Component llega al navegador
    nota: {
        id: number;
        titulo: string;
        contenido: string;
        latitud: number | null;
        longitud: number | null;
    };
};

const estadoInicial: EstadoFormulario = { error: null };

export function FormularioEditarNota({ nota }: Props) {
    // .bind(null, nota.id) crea una copia de la acción con el id ya puesto
    const accionConId = editarNotaAction.bind(null, nota.id);
    const [estado, accion, pendiente] = useActionState(accionConId, estadoInicial);

    // Etapa 6a: la ubicación guardada (o null) aparece ya cargada en el botón
    const ubicacion =
        nota.latitud !== null && nota.longitud !== null
            ? { latitud: nota.latitud, longitud: nota.longitud }
            : null;

    return (
        <form action={accion} className="mt-4 flex max-w-xl flex-col gap-4">
            {estado.error && (
                <p role="alert" className="rounded border border-red-500 p-3 text-red-500">
                    {estado.error}
                </p>
            )}
            <input
                name="titulo"
                required
                maxLength={255}
                placeholder="Título"
                defaultValue={estado.valores?.titulo ?? nota.titulo}
                className="rounded border p-2"
            />
            <textarea
                name="contenido"
                required
                rows={5}
                placeholder="Contenido"
                defaultValue={estado.valores?.contenido ?? nota.contenido}
                className="rounded border p-2"
            />
            <BotonUbicacion inicial={ubicacion} />
            <div className="flex flex-wrap gap-3">
                <button
                    type="submit"
                    disabled={pendiente}
                    className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                    {pendiente ? "Guardando..." : "Guardar cambios"}
                </button>
                <Link
                    href={`/notas/${nota.id}`}
                    className="rounded border px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                >
                    Cancelar
                </Link>
            </div>
        </form>
    );
}