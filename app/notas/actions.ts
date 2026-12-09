"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { crearNota } from "@/lib/notas";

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