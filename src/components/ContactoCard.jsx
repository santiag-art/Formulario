// ContactoCard.jsx — construido según la especificación de la guía:
// recibe los datos por props y expone un botón Eliminar type="button".

// Componente que muestra la tarjeta visual de un contacto.
export default function ContactoCard({ id, nombre, telefono, correo, etiqueta, onDelete, delay = 0 }) {
    const inicial = nombre?.trim().charAt(0).toUpperCase() || "?";

    return (
        <article
            className="mt-4 flex animate-pop-in gap-3 rounded-xl border border-slate-200 bg-white/90 p-4 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-900/10 dark:border-slate-800 dark:bg-slate-800/60"
            style={{ animationDelay: `${delay}ms` }}
        >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-semibold text-violet-700 transition-transform duration-300 hover:scale-110 dark:bg-violet-500/15 dark:text-violet-300">
                {inicial}
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <h3 className="truncate text-base font-medium text-slate-800 dark:text-slate-100">
                    {nombre}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">☎📱 {telefono}</p>
                {correo && <p className="truncate text-sm text-slate-500 dark:text-slate-400">📫 {correo}</p>}
                {etiqueta && (
                    <span className="mt-1 inline-flex w-fit items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-700/60 dark:text-slate-300">
                        🏷 {etiqueta}
                    </span>
                )}
                <div className="mt-2 flex justify-end">
                    {/* type="button" evita que dispare un submit accidental */}
                    <button
                        type="button"
                        className="cursor-pointer rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-600 transition-all duration-200 hover:scale-105 hover:bg-rose-100 active:scale-95 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20"
                        onClick={() => onDelete(id)}
                    >
                        🚮 Eliminar
                    </button>
                </div>
            </div>
        </article>
    );
}