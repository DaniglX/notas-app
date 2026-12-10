"use client";

import { useState } from "react";

type Coordenadas = { latitud: number; longitud: number } | null;

// Etapa 6a. Pide la ubicación al navegador y la guarda en dos inputs ocultos,
// para que viaje con el resto del formulario a la Server Action.
export function BotonUbicacion({ inicial = null }: { inicial?: Coordenadas }) {
    const [coords, setCoords] = useState<Coordenadas>(inicial);
    const [mensaje, setMensaje] = useState<string | null>(null);
    const [buscando, setBuscando] = useState(false);

    function obtenerUbicacion() {
        if (!("geolocation" in navigator)) {
            setMensaje("Tu navegador no soporta geolocalización.");
            return;
        }
        if (!window.isSecureContext) {
            setMensaje("La ubicación solo funciona con HTTPS (o en localhost).");
            return;
        }
        setBuscando(true);
        setMensaje(null);
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setCoords({ latitud: pos.coords.latitude, longitud: pos.coords.longitude });
                setMensaje(`Precisión aproximada: ${Math.round(pos.coords.accuracy)} m`);
                setBuscando(false);
            },
            (err) => {
                const textos: Record<number, string> = {
                    1: "Permiso denegado. Actívalo en la configuración del sitio.",
                    2: "No se pudo determinar la ubicación.",
                    3: "Se agotó el tiempo de espera. Intenta de nuevo.",
                };
                setMensaje(textos[err.code] ?? err.message);
                setBuscando(false);
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
        );
    }

    return (
        <div className="flex flex-col gap-2 rounded border p-3">
            <input type="hidden" name="latitud" value={coords?.latitud ?? ""} />
            <input type="hidden" name="longitud" value={coords?.longitud ?? ""} />
            <div className="flex flex-wrap items-center gap-3">
                <button
                    type="button" /* type="button": NO envía el formulario */
                    onClick={obtenerUbicacion}
                    disabled={buscando}
                    className="rounded border px-3 py-2 hover:bg-zinc-100 disabled:opacity-50 dark:hover:bg-zinc-800"
                >
                    {buscando ? "Obteniendo..." : "📍 Agregar mi ubicación"}
                </button>
                {coords && (
                    <button type="button" onClick={() => setCoords(null)} className="text-sm underline">
                        Quitar ubicación
                    </button>
                )}
            </div>
            <p className="text-sm text-zinc-500">
                {coords
                    ? `Lat ${coords.latitud.toFixed(5)}, Lng ${coords.longitud.toFixed(5)}`
                    : "Sin ubicación"}
            </p>
            {mensaje && <p className="text-sm text-zinc-500">{mensaje}</p>}
        </div>
    );
}
