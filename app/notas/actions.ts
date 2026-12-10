"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { actualizarNota, borrarNota, crearNota } from "@/lib/notas";

// Lo que la acción le regresa al formulario
export type EstadoFormulario = {
    error: string | null;
    valores?: { titulo: string; contenido: string }; // Reto 1: lo que escribió el usuario
};

const esquemaNota = z.object({
    titulo: z.string().trim().min(1, "El título es obligatorio").max(255),
    contenido: z.string().trim().min(1, "El contenido es obligatorio"),
    // Etapa 6a: llegan como texto desde inputs ocultos; "" = sin ubicación
    latitud: z.union([z.literal(""), z.coerce.number().min(-90).max(90)]),
    longitud: z.union([z.literal(""), z.coerce.number().min(-180).max(180)]),
});

// Un id que llega del navegador también se valida: entero positivo
const esquemaId = z.number().int().positive();

// Lee y valida el formulario (lo usan crear y editar: mismas reglas)
function leerFormulario(formData: FormData) {
    const titulo = String(formData.get("titulo") ?? "");
    const contenido = String(formData.get("contenido") ?? "");
    const resultado = esquemaNota.safeParse({
        titulo,
        contenido,
        latitud: String(formData.get("latitud") ?? ""),
        longitud: String(formData.get("longitud") ?? ""),
    });

    if (!resultado.success) {
        // Se DEVUELVE el error (no se lanza): es un error del usuario y se le muestra
        return {
            ok: false as const,
            estado: { error: resultado.error.issues[0].message, valores: { titulo, contenido } },
        };
    }
    const { latitud, longitud } = resultado.data;
    const conUbicacion = latitud !== "" && longitud !== "";
    return {
        ok: true as const,
        datos: {
            titulo: resultado.data.titulo,
            contenido: resultado.data.contenido,
            latitud: conUbicacion ? latitud : null,
            longitud: conUbicacion ? longitud : null,
        },
    };
}

export async function crearNotaAction(
    _estado: EstadoFormulario,
    formData: FormData,
): Promise<EstadoFormulario> {
    const r = leerFormulario(formData);
    if (!r.ok) return r.estado;

    await crearNota(r.datos);
    revalidatePath("/notas");
    redirect("/notas");
}

// Etapa 4b — EDITAR. El id no viene del formulario: se "pega" con .bind()
// en el componente y llega como primer argumento.
export async function editarNotaAction(
    id: number,
    _estado: EstadoFormulario,
    formData: FormData,
): Promise<EstadoFormulario> {
    if (!esquemaId.safeParse(id).success) throw new Error("Id inválido");

    const r = leerFormulario(formData);
    if (!r.ok) return r.estado;

    const cambiadas = await actualizarNota(id, r.datos);
    if (cambiadas === 0) throw new Error("La nota no existe");

    revalidatePath("/notas");
    revalidatePath(`/notas/${id}`);
    redirect(`/notas/${id}`); // regresa al detalle con los datos nuevos
}

// Etapa 4b — BORRAR. Se llama desde un <form> (POST), nunca desde un enlace (GET).
export async function borrarNotaAction(id: number) {
    if (!esquemaId.safeParse(id).success) throw new Error("Id inválido");

    await borrarNota(id);
    revalidatePath("/notas");
    redirect("/notas"); // el detalle ya no existe: se vuelve a la lista
}
