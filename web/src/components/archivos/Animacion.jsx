/** Animación en bucle tipo GIF: un documento siendo leído. */
export default function Animacion() {
  return (
    <svg viewBox="0 0 80 96" className="h-24 w-20 shrink-0" aria-hidden="true">
      <path d="M8 4h46l18 18v70H8zM54 4v18h18" className="fill-none stroke-neutral-600 stroke-2" />
      {[34, 46, 58, 70].map((y) => (
        <rect key={y} x="18" y={y} width={y === 70 ? 28 : 44} height="3" rx="1.5" className="fill-neutral-500" />
      ))}
      <rect x="2" y="26" width="76" height="2" className="fill-white motion-reduce:hidden">
        <animateTransform attributeName="transform" type="translate" values="0 0; 0 58; 0 0" dur="1.8s" repeatCount="indefinite" />
      </rect>
    </svg>
  );
}
