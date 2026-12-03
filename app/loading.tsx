export default function Loading() {
  return (
    <div
      className="min-h-screen bg-[#F3F1EA] text-[#16150F]"
      role="status"
      aria-live="polite"
      aria-label="Loading The Hidden Gym"
    >
      {/* Metadata Strip Skeleton */}
      <div className="border-b border-[rgba(22,21,15,0.18)]">
        <div className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-3 flex items-center justify-between gap-4">
          <div className="h-3 w-48 bg-[#16150F]/10 motion-safe:animate-pulse" />
          <div className="hidden sm:block h-3 w-40 bg-[#16150F]/10 motion-safe:animate-pulse" />
        </div>
      </div>

      {/* Navbar Skeleton */}
      <div className="border-b border-[rgba(22,21,15,0.18)]">
        <div className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-4 flex items-center justify-between gap-6">
          <div className="h-6 w-40 bg-[#16150F]/15 motion-safe:animate-pulse" />
          <div className="hidden lg:flex items-center gap-6">
            <div className="h-3 w-16 bg-[#16150F]/10 motion-safe:animate-pulse" />
            <div className="h-3 w-20 bg-[#16150F]/10 motion-safe:animate-pulse" />
            <div className="h-3 w-20 bg-[#16150F]/10 motion-safe:animate-pulse" />
            <div className="h-3 w-24 bg-[#16150F]/10 motion-safe:animate-pulse" />
          </div>
          <div className="h-10 w-32 bg-[#16150F]/12 motion-safe:animate-pulse" />
        </div>
      </div>

      {/* Hero Cover Skeleton */}
      <div className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] pt-[clamp(28px,3.5vw,48px)] pb-[clamp(36px,4.5vw,56px)]">
        <div className="flex justify-between border-b border-[rgba(22,21,15,0.18)] pb-3 mb-8">
          <div className="h-3 w-48 bg-[#16150F]/10 motion-safe:animate-pulse" />
          <div className="h-3 w-28 bg-[#16150F]/10 motion-safe:animate-pulse" />
        </div>

        <div className="space-y-4">
          <div className="h-14 sm:h-20 w-4/5 max-w-[780px] bg-[#16150F]/12 motion-safe:animate-pulse" />
          <div className="h-14 sm:h-20 w-3/5 max-w-[620px] bg-[#16150F]/12 motion-safe:animate-pulse" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-12 items-center mt-10">
          <div className="space-y-4">
            <div className="h-5 w-full max-w-[460px] bg-[#16150F]/10 motion-safe:animate-pulse" />
            <div className="h-5 w-11/12 max-w-[420px] bg-[#16150F]/10 motion-safe:animate-pulse" />
            <div className="h-5 w-3/4 max-w-[340px] bg-[#16150F]/10 motion-safe:animate-pulse" />
            <div className="flex gap-4 pt-3">
              <div className="h-11 w-44 bg-[#16150F]/15 motion-safe:animate-pulse" />
              <div className="h-11 w-28 bg-[#16150F]/10 motion-safe:animate-pulse" />
            </div>
          </div>
          <div className="w-full max-w-[600px] aspect-[4/3] bg-[#E8E4D8] border border-[rgba(22,21,15,0.12)] motion-safe:animate-pulse lg:justify-self-end" />
        </div>
      </div>

      <span className="sr-only">Loading The Hidden Gym content…</span>
    </div>
  );
}
