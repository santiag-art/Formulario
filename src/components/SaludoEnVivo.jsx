// Importa hook para manejar el estado del input.
import { useState } from "react";

// Componente que saluda en tiempo real mientras el usuario escribe su nombre.
export default function SaludoEnVivo() {
    // Estado controlado del input de nombre.
    const [nombre, setNombre] = useState("");

    // Nombre "limpio", sin espacios sobrantes al inicio/fin.
    const nombreLimpio = nombre.trim();

    return (
        <div className="rounded-2xl border border-slate-200/70 bg-white/80 p-5 shadow-lg shadow-violet-900/5 backdrop-blur-sm transition-colors duration-300 dark:border-slate-800/70 dark:bg-slate-800/60">
            <label
                htmlFor="saludo-nombre"
                className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400"
            >
                ¿Cómo te llamas?
            </label>
            <input
                id="saludo-nombre"
                type="text"
                placeholder="Escribe tu nombre..."
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:scale-[1.01] focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
            />

            {/* Zona de saludo: reserva altura mínima para que el layout no salte al aparecer/desaparecer. */}
            <div className="mt-3 min-h-[2.5rem]">
                {nombreLimpio && (
                    <p
                        // La key cambia solo al pasar de "vacío" a "con texto" (no en cada tecla),
                        // así la animación se dispara una sola vez al empezar a escribir.
                        key="saludo-visible"
                        className="animate-pop-in rounded-lg bg-violet-50 px-3 py-2 text-sm font-medium text-violet-700 dark:bg-violet-500/10 dark:text-violet-300"
                    >
                        👋 ¡Hola, {nombreLimpio}! Qué bueno tenerte por aquí.
                    </p>
                )}
            </div>
        </div>
    );
}
