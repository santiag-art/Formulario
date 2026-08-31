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

    // Controla si se muestra el mensaje de éxito tras guardar.
    const [exito, setExito] = useState(false);

    // Mensajes de error por campo (uno por campo, se muestran todos a la vez).
    const [errores, setErrores] = useState({});

    // Actualiza un campo del formulario cuando el usuario escribe.
    const onChange = (e) => {
        // Extrae nombre del input y valor actual.
        const { name, value } = e.target;
        // Copia estado anterior y reemplaza solo el campo modificado.
        setForm((f) => ({ ...f, [name]: value }));
        // Limpia el error de ese campo en cuanto el usuario empieza a corregirlo.
        setErrores((er) => (er[name] ? { ...er, [name]: undefined } : er));
    };

    // Revisa todos los campos y arma un objeto con un mensaje por cada uno que falle.
    const validar = () => {
        const nuevosErrores = {};

        if (!form.nombre.trim()) {
            nuevosErrores.nombre = "El nombre es obligatorio.";
        }

        if (!form.telefono.trim()) {
            nuevosErrores.telefono = "El teléfono es obligatorio.";
        } else if (form.telefono.trim().length < 7) {
            nuevosErrores.telefono = "El teléfono debe tener mínimo 7 caracteres.";
        }

        if (!form.correo.trim()) {
            nuevosErrores.correo = "El correo es obligatorio.";
        } else if (!form.correo.includes("@")) {
            nuevosErrores.correo = "El correo debe contener @.";
        }

        return nuevosErrores;
    };

    // Controla el envío del formulario.
    const onSubmit = async (e) => {
        // Evita que el navegador recargue la página al enviar.
        e.preventDefault();

        // Valida todos los campos de una sola vez y muestra todos los mensajes.
        const nuevosErrores = validar();
        setErrores(nuevosErrores);
        if (Object.keys(nuevosErrores).length > 0) {
            return;
        }

        try {
            // Envía los datos al padre y espera a que se guarden de verdad en JSON Server.
            await onAgregar(form);
            // Limpia el formulario y los errores después de guardar.
            setForm({ nombre: "", correo: "", telefono: "", etiqueta: "" });
            setErrores({});
            // Muestra el mensaje de éxito y lo oculta a los 3 segundos.
            setExito(true);
            setTimeout(() => setExito(false), 3000);
        } catch {
            // Si falla, App.jsx ya se encarga de mostrar el banner de error global.
        }
    };

    const inputClass = (campo) =>
        `rounded-lg border bg-white px-3 py-2 text-sm text-slate-700 outline-none transition-colors placeholder:text-slate-400 focus:ring-2 focus:ring-violet-500/30 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 ${
            errores[campo]
                ? "border-rose-400 focus:border-rose-500 dark:border-rose-500/70"
                : "border-slate-300 focus:border-violet-500 dark:border-slate-700"
        }`;

    // Muestra el mensaje de error de un campo, si existe.
    const ErrorCampo = ({ campo }) =>
        errores[campo] ? (
            <p role="alert" className="-mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                {errores[campo]}
            </p>
        ) : null;

    return (
        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-2.5">
            {exito && (
                <p
                    role="status"
                    className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                >
                    ✅ Contacto guardado correctamente
                </p>
            )}
            <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={onChange} className={inputClass("nombre")} />
            <ErrorCampo campo="nombre" />

            <input name="telefono" placeholder="Teléfono" value={form.telefono} onChange={onChange} className={inputClass("telefono")} />
            <ErrorCampo campo="telefono" />

            <input name="correo" placeholder="Correo" value={form.correo} onChange={onChange} className={inputClass("correo")} />
            <ErrorCampo campo="correo" />

            <input name="etiqueta" placeholder="Etiqueta (opcional)" value={form.etiqueta} onChange={onChange} className={inputClass("etiqueta")} />
            <button
                type="submit"
                className="mt-1 cursor-pointer rounded-lg bg-violet-600 py-2.5 text-sm font-medium text-white shadow-sm shadow-violet-600/20 transition-colors hover:bg-violet-700 active:bg-violet-800"
            >
                Agregar contacto
            </button>
        </form>
    );
}