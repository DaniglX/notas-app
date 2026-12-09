import { eq } from "drizzle-orm";
import { db } from "@/db";
import { notas } from "@/db/schema";

export type Nota = typeof notas.$inferSelect;

export async function obtenerNotas(): Promise<Nota[]> {
    return db.select().from(notas).where(eq(notas.archivada, false)).orderBy(notas.id);
}

export async function obtenerNota(id: number): Promise<Nota | undefined> {
    if (!Number.isInteger(id)) return undefined;
    const [nota] = await db.select().from(notas).where(eq(notas.id, id));
    return nota;
}

export async function crearNota(datos: { titulo: string; contenido: string }) {
    await db.insert(notas).values(datos);
}

// Etapa 4b. Devuelven cuántas filas cambiaron: 0 = el id no existe.
export async function actualizarNota(
    id: number,
    datos: { titulo: string; contenido: string },
) {
    const filas = await db
        .update(notas)
        .set(datos) // creadaEn no va aquí, así que no cambia
        .where(eq(notas.id, id)) // ¡sin where se actualizan TODAS las notas!
        .returning({ id: notas.id });
    return filas.length;
}

export async function borrarNota(id: number) {
    const filas = await db
        .delete(notas)
        .where(eq(notas.id, id)) // ¡sin where se borran TODAS las notas!
        .returning({ id: notas.id });
    return filas.length;
}