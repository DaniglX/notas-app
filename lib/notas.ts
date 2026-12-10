import { and, eq, ilike, or } from "drizzle-orm";
import { db } from "@/db";
import { notas } from "@/db/schema";

export type Nota = typeof notas.$inferSelect;

// Etapa 6a: datos que se guardan al crear o editar (la ubicación es opcional)
type DatosNota = {
    titulo: string;
    contenido: string;
    latitud: number | null;
    longitud: number | null;
};

// En LIKE/ILIKE, % = "cualquier texto" y _ = "un carácter".
// Se escapan (junto con \) para buscarlos como texto normal.
function escaparLike(texto: string) {
    return texto.replace(/[\\%_]/g, (c) => `\\${c}`);
}

export async function obtenerNotas(busqueda?: string): Promise<Nota[]> {
    const q = busqueda?.trim();
    const patron = q ? `%${escaparLike(q)}%` : undefined;

    return db
        .select()
        .from(notas)
        .where(
            and(
                eq(notas.archivada, false),
                // and() ignora el undefined: sin búsqueda solo queda "no archivada"
                patron ? or(ilike(notas.titulo, patron), ilike(notas.contenido, patron)) : undefined,
            ),
        )
        .orderBy(notas.id);
}

export async function obtenerNota(id: number): Promise<Nota | undefined> {
    if (!Number.isInteger(id)) return undefined;
    const [nota] = await db.select().from(notas).where(eq(notas.id, id));
    return nota;
}

export async function crearNota(datos: DatosNota) {
    await db.insert(notas).values(datos);
}

// Etapa 4b. Devuelven cuántas filas cambiaron: 0 = el id no existe.
export async function actualizarNota(id: number, datos: DatosNota) {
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