// Importa el hook para manejar estado local.
import { useState } from "react";
// Importa la tarjeta visual para cada contacto.
import ContactoCard from "./components/ContactoCard";
// Importa el formulario para crear contactos.
import FormularioContacto from "./components/FormularioContacto";
// Importa el saludo en tiempo real.
import SaludoEnVivo from "./components/SaludoEnVivo";
// Importa el hook de la clase 4 para persistir estado en localStorage.
import useLocalStorage from "./hook/useLocalStorage";

// Componente principal de la agenda.
export default function App() {
  // Estado: lista de contactos, ahora persistida en localStorage (clave
  // "contactos") con el hook de la clase 4. Si no hay nada guardado todavía,
  // arranca con el contacto de ejemplo; si ya hay datos, los recupera.
  const [contactos, setContactos] = useLocalStorage("contactos", [
    {
      // Identificador único del contacto.
      id: 1,
      nombre: "Carolina Pérez",
      telefono: "300 123 4567",
      correo: "carolina@sena.edu.co",
      etiqueta: "Compañera",
    },
  ]);

  // Estado propio del input de búsqueda (controlado, independiente de "contactos").
  const [busqueda, setBusqueda] = useState("");

  // Tema claro/oscuro, igual que el ejemplo de la clase 4, también
  // persistido en localStorage (clave "tema") para que no se reinicie
  // cada vez que se recarga la página.
  const [tema, setTema] = useLocalStorage("tema", "claro");

  // Agrega un nuevo contacto al estado.
  const agregarContacto = (nuevo) => {
    // Toma el estado previo y agrega el nuevo con un id generado.
    setContactos((prev) => [...prev, { id: Date.now(), ...nuevo }]);
  };

  // Elimina un contacto por su id.
  const eliminarContacto = (id) => {
    // Filtra todos menos el que coincide con el id a eliminar.
    setContactos((prev) => prev.filter((c) => c.id !== id));
  };

  // Deriva una lista nueva filtrada por nombre en cada render (filter no muta "contactos").
  const contactosFiltrados = contactos.filter((c) =>
    c.nombre.toLowerCase().includes(busqueda.trim().toLowerCase())
  );

  return (
    <div className={tema === "oscuro" ? "dark" : ""}>
      <div className="relative min-h-svh overflow-hidden bg-gradient-to-br from-violet-50 via-white to-sky-50 transition-colors duration-500 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        {/* Fondo decorativo: manchas de color difuminadas en movimiento lento */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-20 h-72 w-72 animate-blob rounded-full bg-violet-300/50 blur-3xl dark:bg-violet-700/25" />
          <div className="absolute top-1/4 -right-24 h-80 w-80 animate-blob rounded-full bg-sky-300/50 blur-3xl [animation-delay:2.5s] dark:bg-sky-700/20" />
          <div className="absolute bottom-0 left-1/4 h-72 w-72 animate-blob rounded-full bg-rose-300/40 blur-3xl [animation-delay:4.5s] dark:bg-rose-700/20" />
          {/* Textura sutil de puntos */}
          <div
            className="absolute inset-0 opacity-[0.35] dark:opacity-[0.15]"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(100,80,200,0.25) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />
        </div>

        <main className="relative px-4 py-8 sm:py-12">
          <div className="mx-auto w-full max-w-lg animate-fade-in-up">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-lg font-semibold text-white shadow-md shadow-violet-600/30 transition-transform duration-300 hover:scale-105 hover:rotate-3">
                  A
                </span>
                <h1
                  className="text-2xl font-semibold text-slate-800 dark:text-slate-100"
                  style={{ fontFamily: "'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif" }}
                >
                  Agenda ADSO
                </h1>
              </div>
              {/* Mismo patrón del hook en la clase 4: alterna el valor y lo persiste. */}
              <button
                type="button"
                className="cursor-pointer whitespace-nowrap rounded-full border border-slate-300 bg-white/70 px-3 py-1.5 text-xs font-medium text-slate-600 backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:border-violet-500 hover:text-violet-600 active:scale-95 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-violet-400"
                onClick={() => setTema(tema === "claro" ? "oscuro" : "claro")}
              >
                {tema === "claro" ? "🌙 Modo oscuro" : "☀️ Modo claro"}
              </button>
            </div>

            <div className="mb-5">
              <SaludoEnVivo />
            </div>

            <div className="rounded-2xl border border-slate-200/70 bg-white/80 p-5 shadow-lg shadow-violet-900/5 backdrop-blur-sm transition-colors duration-300 dark:border-slate-800/70 dark:bg-slate-800/60">
              <FormularioContacto onAgregar={agregarContacto} />
            </div>

            {/* Input controlado: value + onChange atado al estado "busqueda". */}
            <input
              type="text"
              className="mt-5 mb-4 w-full rounded-lg border border-slate-300 bg-white/80 px-3 py-2 text-sm text-slate-700 shadow-sm outline-none backdrop-blur-sm transition-all duration-200 placeholder:text-slate-400 focus:scale-[1.01] focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:placeholder:text-slate-500"
              placeholder="Buscar contacto por nombre..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />

            <section className="flex flex-col">
              {contactosFiltrados.length === 0 ? (
                <p className="animate-fade-in py-6 text-center text-sm text-slate-400 dark:text-slate-500">
                  No se encontraron contactos
                </p>
              ) : (
                contactosFiltrados.map((c, i) => (
                  <ContactoCard
                    key={c.id}
                    id={c.id}
                    nombre={c.nombre}
                    telefono={c.telefono}
                    correo={c.correo}
                    etiqueta={c.etiqueta}
                    onDelete={eliminarContacto}
                    delay={i * 60}
                  />
                ))
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

{/* e es el objeto del evento que React pasa automáticamente cada vez que se dispara onChange (cada tecla que el usuario presiona en el input).
      e.target es el elemento del DOM que disparó ese evento — aquí, el propio <input>.
      e.target.value es el contenido actual de ese input, el texto que quedó ahí justo después de esa tecla.
      setBusqueda(e.target.value) toma ese texto y lo guarda como el nuevo valor del estado busqueda. */}