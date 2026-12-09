"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function BuscadorNotas() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Si el componente desaparece, cancela el temporizador pendiente
    useEffect(
        () => () => {
            if (temporizador.current) clearTimeout(temporizador.current);
        },
        [],
    );

    function alEscribir(texto: string) {
        // DEBOUNCE: cada letra cancela el temporizador anterior; la URL solo
        // cambia cuando la persona deja de teclear 300 ms.
        if (temporizador.current) clearTimeout(temporizador.current);
        temporizador.current = setTimeout(() => {
            const params = new URLSearchParams(searchParams);
            const q = texto.trim();
            if (q) params.set("q", q);
            else params.delete("q"); // vacío → la URL vuelve a ser /notas
            const query = params.toString();
            // replace (no push): no llena el historial con cada búsqueda
            router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
        }, 300);
    }

    return (
        <input
            type="search"
            placeholder="Buscar notas..."
            aria-label="Buscar notas"
            defaultValue={searchParams.get("q") ?? ""}
            onChange={(e) => alEscribir(e.target.value)}
            className="min-w-0 flex-1 rounded border p-2"
        />
    );
}