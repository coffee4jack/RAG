/** Animación en bucle tipo GIF: un documento siendo leído. */
export default function Animacion() {
  return (
    <svg viewBox="0 0 80 96" className="h-24 w-20" aria-hidden="true">
      <path d="M8 4h46l18 18v70H8z" fill="none" stroke="#525252" strokeWidth="2" />
      <path d="M54 4v18h18" fill="none" stroke="#525252" strokeWidth="2" />
      {[34, 46, 58, 70].map((y) => (
        <rect key={y} x="18" y={y} width={y === 70 ? 28 : 44} height="3" rx="1.5" fill="#737373" />
      ))}
      <rect x="2" y="26" width="76" height="2" fill="#fff" className="motion-safe:animate-leer" />
    </svg>
  );
}
