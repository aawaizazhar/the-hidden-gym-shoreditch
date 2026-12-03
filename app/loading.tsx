export default function Loading() {
  return (
    <div
      className="min-h-screen bg-[#F3F1EA] text-[#16150F] flex items-center justify-center px-6"
      role="status"
      aria-live="polite"
    >
      <div className="max-w-[420px] w-full border-t border-b border-[rgba(22,21,15,0.2)] py-8 text-center space-y-3">
        <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#E44E12]">
          The Hidden Gym · London E2
        </p>
        <p className="font-serif italic text-2xl text-[#16150F]">
          Opening the floor…
        </p>
      </div>
    </div>
  );
}
