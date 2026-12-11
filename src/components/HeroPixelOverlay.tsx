interface HeroPixelOverlayProps {
  mosaicPositionClass?: string;
}

/**
 * Subtle retro-sport pixelated dot-matrix and Electric Yellow / Peach pixel mosaic
 * used across Deep Teal hero sections for visual depth without clutter.
 */
export default function HeroPixelOverlay({
  mosaicPositionClass = 'right-8 bottom-6',
}: HeroPixelOverlayProps) {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(rgba(241, 238, 232, 0.14) 1.5px, transparent 1.5px)',
          backgroundSize: '18px 18px',
        }}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none hidden sm:grid grid-cols-5 gap-2 absolute ${mosaicPositionClass} opacity-75`}
        aria-hidden="true"
      >
        <span className="w-3 h-3 rounded-[2px] bg-transparent" />
        <span className="w-3 h-3 rounded-[2px] bg-transparent" />
        <span className="w-3 h-3 rounded-[2px] bg-cream/15" />
        <span className="w-3 h-3 rounded-[2px] bg-eyellow/35" />
        <span className="w-3 h-3 rounded-[2px] bg-peach/35" />

        <span className="w-3 h-3 rounded-[2px] bg-transparent" />
        <span className="w-3 h-3 rounded-[2px] bg-eyellow/25" />
        <span className="w-3 h-3 rounded-[2px] bg-peach/30" />
        <span className="w-3 h-3 rounded-[2px] bg-eyellow/70 shadow-[0_0_12px_rgba(245,229,0,0.45)]" />
        <span className="w-3 h-3 rounded-[2px] bg-cream/25" />

        <span className="w-3 h-3 rounded-[2px] bg-cream/15" />
        <span className="w-3 h-3 rounded-[2px] bg-peach/45" />
        <span className="w-3 h-3 rounded-[2px] bg-eyellow/55" />
        <span className="w-3 h-3 rounded-[2px] bg-cream/30" />
        <span className="w-3 h-3 rounded-[2px] bg-eyellow/85 shadow-[0_0_14px_rgba(245,229,0,0.55)]" />
      </div>
    </>
  );
}
