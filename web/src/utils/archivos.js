export const TIPOS = ".pdf,.png,.jpg,.jpeg";

export const esAceptado = (archivo) => /\.(pdf|png|jpe?g)$/i.test(archivo.name);
