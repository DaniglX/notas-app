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
});

export async function crearNotaAction(
    _estado: EstadoFormulario,
    formData: FormData,
): Promise<EstadoFormulario> {
    const titulo = String(formData.get("titulo") ?? "");
    const contenido = String(formData.get("contenido") ?? "");
    const resultado = esquemaNota.safeParse({ titulo, contenido });
    if (!resultado.success) {
        // Se DEVUELVE el error (no se lanza): es un error del usuario y se le muestra
        return {
            error: resultado.error.issues[0].message,
            valores: { titulo, contenido },
        };
    }

    await crearNota(resultado.data);
    revalidatePath("/notas");
    redirect("/notas");
}
// Un id que llega del navegador también se valida: entero positivo
const esquemaId = z.number().int().positive();

// Etapa 4b — EDITAR. El id no viene del formulario: se "pega" con .bind()
// en el componente y llega como primer argumento.
export async function editarNotaAction(
    id: number,
    _estado: EstadoFormulario,
    formData: FormData,
): Promise<EstadoFormulario> {
    if (!esquemaId.safeParse(id).success) throw new Error("Id inválido");

    const titulo = String(formData.get("titulo") ?? "");
    const contenido = String(formData.get("contenido") ?? "");
    const resultado = esquemaNota.safeParse({ titulo, contenido }); // mismas reglas que crear
    if (!resultado.success) {
        return { error: resultado.error.issues[0].message, valores: { titulo, contenido } };
    }

    const cambiadas = await actualizarNota(id, resultado.data);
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