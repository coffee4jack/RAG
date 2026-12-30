export const esPdf = (archivo) => archivo.name.toLowerCase().endsWith(".pdf");

export const formatearTamano = (bytes) =>
  bytes < 1024 * 1024
    ? `${Math.ceil(bytes / 1024)} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
