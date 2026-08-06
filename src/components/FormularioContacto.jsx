// Importa hook para manejar estado del formulario.
import { useState } from "react";

// Componente de formulario para crear un contacto.
export default function FormularioContacto({ onAgregar }) {
    // Estado local con los campos del formulario.
    const [form, setForm] = useState({
        nombre: "",
        correo: "",
        telefono: "",
        etiqueta: "",
    });

    // Actualiza un campo del formulario cuando el usuario escribe.
    const onChange = (e) => {
        // Extrae nombre del input y valor actual.
        const { name, value } = e.target;
        // Copia estado anterior y reemplaza solo el campo modificado.
        setForm((f) => ({ ...f, [name]: value }));
    };

    // Controla el envío del formulario.
    const onSubmit = (e) => {
        // Evita que el navegador recargue la página al enviar.
        e.preventDefault();
        // Valida que nombre y teléfono no estén vacíos.
        if (!form.nombre.trim() || !form.telefono.trim()) {
            alert("Completa al menos Nombre y Teléfono");
            return;
        }
        // Envía los datos al componente padre para agregarlos a la lista.
        onAgregar(form);
        // Limpia el formulario después de guardar.
        setForm({ nombre: "", correo: "", telefono: "", etiqueta: "" });
    };

    const inputClass =
        "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:scale-[1.01] focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500";

    return (
        <form onSubmit={onSubmit} className="flex flex-col gap-2.5">
            <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={onChange} className={inputClass} />
            <input name="telefono" placeholder="Teléfono" value={form.telefono} onChange={onChange} className={inputClass} />
            <input name="correo" placeholder="Correo" value={form.correo} onChange={onChange} className={inputClass} />
            <input name="etiqueta" placeholder="Etiqueta (opcional)" value={form.etiqueta} onChange={onChange} className={inputClass} />
            <button
                type="submit"
                className="mt-1 cursor-pointer rounded-lg bg-violet-600 py-2.5 text-sm font-medium text-white shadow-sm shadow-violet-600/20 transition-all duration-200 hover:scale-[1.02] hover:bg-violet-700 hover:shadow-md hover:shadow-violet-600/30 active:scale-95 active:bg-violet-800"
            >
                Agregar contacto
            </button>
        </form>
    );
}