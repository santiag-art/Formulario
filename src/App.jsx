import { useEffect, useState } from "react";
import ContactoCard from "./components/ContactoCard";
import FormularioContacto from "./components/FormularioContacto";
import useLocalStorage from "./hook/useLocalStorage";
import {
  obtenerContactos,
  crearContacto,
  eliminarContacto as eliminarContactoApi,
} from "./services/contactosApi";

export default function App() {
  const [contactos, setContactos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [orden, setOrden] = useState(null); // null | "asc" | "desc"
  const [tema, setTema] = useLocalStorage("tema", "claro");
  const [cargando, setCargando] = useState(true);

  // Paginación
  const [paginaActual, setPaginaActual] = useState(1);
  const [contactosPorPagina, setContactosPorPagina] = useState(3);

  // Interruptor de pruebas: cuando está activo, toda escritura al servidor falla a propósito.
  const [servidorApagado, setServidorApagado] = useState(false);
  // Mensaje del banner rojo de error global (null = oculto).
  const [errorGlobal, setErrorGlobal] = useState(null);

  // Muestra el banner rojo y lo oculta solo a los 4 segundos.
  const mostrarErrorGlobal = (mensaje) => {
    setErrorGlobal(mensaje);
    setTimeout(() => setErrorGlobal(null), 4000);
  };

  useEffect(() => {
    obtenerContactos()
      .then(setContactos)
      .catch((error) => {
        console.error("Error GET:", error);
        alert("No se pudo conectar con JSON Server. Ejecuta: npm run server");
      })
      .finally(() => setCargando(false));
  }, []);

  const agregarContacto = async (nuevo) => {
    // Si el interruptor de pruebas está activo, ni siquiera se llama al servidor real.
    if (servidorApagado) {
      const error = new Error("Servidor apagado (simulado)");
      console.error("Error POST:", error);
      mostrarErrorGlobal("⚠️ No se pudo guardar: el servidor no responde (simulado).");
      throw error; // Re-lanza para que el formulario no muestre el mensaje de éxito.
    }
    try {
      const contactoGuardado = await crearContacto(nuevo);
      setContactos((prev) => [...prev, contactoGuardado]);
    } catch (error) {
      console.error("Error POST:", error);
      mostrarErrorGlobal("⚠️ No se pudo guardar el contacto en JSON Server.");
      throw error; // Re-lanza para que el formulario no muestre el mensaje de éxito.
    }
  };

  const eliminarContacto = async (id) => {
    if (servidorApagado) {
      console.error("Error DELETE:", new Error("Servidor apagado (simulado)"));
      mostrarErrorGlobal("⚠️ No se pudo eliminar: el servidor no responde (simulado).");
      return;
    }
    try {
      await eliminarContactoApi(id);
      setContactos((prev) => prev.filter((c) => c.id !== id));
    } catch (error) {
      console.error("Error DELETE:", error);
      mostrarErrorGlobal("⚠️ No se pudo eliminar el contacto de JSON Server.");
    }
  };

  const contactosFiltrados = contactos
    .filter((c) => c.nombre.toLowerCase().includes(busqueda.trim().toLowerCase()))
    .sort((a, b) => {
      if (orden === "asc") return a.nombre.localeCompare(b.nombre, "es", { sensitivity: "base" });
      if (orden === "desc") return b.nombre.localeCompare(a.nombre, "es", { sensitivity: "base" });
      return 0;
    });

  const totalPaginas = Math.max(1, Math.ceil(contactosFiltrados.length / contactosPorPagina));
  const indiceInicio = (paginaActual - 1) * contactosPorPagina;
  const contactosPaginados = contactosFiltrados.slice(indiceInicio, indiceInicio + contactosPorPagina);

  // Vuelve a la página 1 cuando cambia la búsqueda, el orden o el tamaño de página.
  useEffect(() => {
    setPaginaActual(1);
  }, [busqueda, orden, contactosPorPagina]);

  // Si la página actual queda fuera de rango (ej. al eliminar contactos), la ajusta.
  useEffect(() => {
    if (paginaActual > totalPaginas) setPaginaActual(totalPaginas);
  }, [totalPaginas]);

  return (
    <div className={tema === "oscuro" ? "dark" : ""}>
      {errorGlobal && (
        <div
          role="alert"
          className="fixed inset-x-0 top-0 z-50 bg-rose-600 px-4 py-3 text-center text-sm font-medium text-white shadow-md"
        >
          {errorGlobal}
        </div>
      )}
      <main className="min-h-svh bg-slate-50 px-4 py-8 transition-colors duration-300 dark:bg-slate-900 sm:py-12">
        <div className="mx-auto w-full max-w-lg">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-lg font-semibold text-white shadow-sm shadow-violet-600/30">A</span>
              <h1 className="text-2xl font-semibold text-slate-800 dark:text-slate-100" style={{ fontFamily: "'Trebuchet MS', Arial, sans-serif" }}>
                Agenda ADSO
              </h1>
            </div>
            <button
              type="button"
              className="cursor-pointer whitespace-nowrap rounded-full border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-violet-500 hover:text-violet-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-violet-400"
              onClick={() => setTema(tema === "claro" ? "oscuro" : "claro")}
            >
              {tema === "claro" ? "🌙 Modo oscuro" : "☀️ Modo claro"}
            </button>
          </div>

          <label className="mb-4 flex w-fit cursor-pointer items-center gap-2 rounded-full border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-rose-400 hover:text-rose-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-rose-400 dark:hover:text-rose-400">
            <input
              type="checkbox"
              checked={servidorApagado}
              onChange={(e) => setServidorApagado(e.target.checked)}
              className="accent-rose-600"
            />
            🔌 Simular servidor apagado
          </label>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
            <FormularioContacto onAgregar={agregarContacto} />
          </div>

          <input
            type="text"
            className="mt-5 mb-4 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm outline-none transition-colors placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
            placeholder="Buscar contacto por nombre..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setOrden(orden === "asc" ? null : "asc")}
                className={`cursor-pointer whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  orden === "asc"
                    ? "border-violet-600 bg-violet-600 text-white"
                    : "border-slate-300 text-slate-600 hover:border-violet-500 hover:text-violet-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-violet-400"
                }`}
              >
                A → Z
              </button>
              <button
                type="button"
                onClick={() => setOrden(orden === "desc" ? null : "desc")}
                className={`cursor-pointer whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  orden === "desc"
                    ? "border-violet-600 bg-violet-600 text-white"
                    : "border-slate-300 text-slate-600 hover:border-violet-500 hover:text-violet-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-violet-400"
                }`}
              >
                Z → A
              </button>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {contactosFiltrados.length}{" "}
                {contactosFiltrados.length === 1 ? "contacto" : "contactos"}
                {contactosFiltrados.length > 0 && ` · página ${paginaActual} de ${totalPaginas}`}
              </span>
              <select
                className="rounded-full border border-slate-300 bg-white px-2 py-1.5 text-xs font-medium text-slate-600 outline-none transition-colors focus:border-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                value={contactosPorPagina}
                onChange={(e) => setContactosPorPagina(Number(e.target.value))}
              >
                <option value={3}>3 / pág.</option>
                <option value={5}>5 / pág.</option>
                <option value={10}>10 / pág.</option>
              </select>
            </div>
          </div>

          <section className="flex flex-col">
            {cargando ? (
              <p className="py-6 text-center text-sm text-slate-400">Cargando contactos...</p>
            ) : contactosFiltrados.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-400 dark:text-slate-500">No se encontraron contactos</p>
            ) : (
              contactosPaginados.map((c) => (
                <ContactoCard key={c.id} {...c} onDelete={eliminarContacto} />
              ))
            )}
          </section>

          {!cargando && contactosFiltrados.length > 0 && totalPaginas > 1 && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
              <button
                type="button"
                disabled={paginaActual === 1}
                onClick={() => setPaginaActual((p) => p - 1)}
                className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-violet-500 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                ← Anterior
              </button>
              {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPaginaActual(n)}
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    n === paginaActual
                      ? "border-violet-600 bg-violet-600 text-white"
                      : "border-slate-300 bg-white text-slate-600 hover:border-violet-500 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                disabled={paginaActual === totalPaginas}
                onClick={() => setPaginaActual((p) => p + 1)}
                className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-violet-500 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                Siguiente →
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
