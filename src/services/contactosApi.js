const API = "http://localhost:3001/contactos";

export async function obtenerContactos() {
  const respuesta = await fetch(API);
  if (!respuesta.ok) throw new Error("No se pudieron cargar los contactos");
  return respuesta.json();
}

export async function crearContacto(contacto) {
  const respuesta = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(contacto),
  });
  if (!respuesta.ok) throw new Error("No se pudo crear el contacto");
  return respuesta.json();
}

export async function eliminarContacto(id) {
  const respuesta = await fetch(`${API}/${id}`, { method: "DELETE" });
  if (!respuesta.ok) throw new Error("No se pudo eliminar el contacto");
}
