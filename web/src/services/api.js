async function pedir(ruta, opciones) {
  const respuesta = await fetch(`/api/${ruta}`, opciones);
  if (respuesta.status === 204) return null;
  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) throw new Error(datos.error || "No se pudo conectar con la API.");
  return datos;
}

export const listarDocumentos = () => pedir("documentos");
export const borrarDocumento = (id) => pedir(`documentos/${id}`, { method: "DELETE" });

export function subirDocumento(archivo) {
  const cuerpo = new FormData();
  cuerpo.append("archivo", archivo);
  return pedir("documentos", { method: "POST", body: cuerpo });
}

export async function preguntar(pregunta) {
  let actual = await pedir("preguntas", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pregunta }),
  });
  // La respuesta puede tardar horas: se consulta hasta que termine.
  while (actual.status === "pendiente" || actual.status === "procesando") {
    await new Promise((listo) => setTimeout(listo, 2000));
    actual = await pedir(`preguntas/${actual.id}`).catch(() => actual);
  }
  if (actual.status === "error") throw new Error(actual.error);
  const fuentes = actual.sources.map((f) => `${f.document}, página ${f.page}`);
  return fuentes.length ? `${actual.answer}\n\nFuentes: ${fuentes.join("; ")}` : actual.answer;
}
