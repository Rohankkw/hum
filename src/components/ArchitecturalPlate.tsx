interface ArchitecturalPlateProps {
  src: string;
  alt: string;
  aspectClass: string;
  objectPositionClass?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Reusable architectural plate container with:
 * - Shutter clip-reveal on scroll entry
 * - Isolated overscan parallax wrapper so <img> CSS hover zoom never collides with GSAP transform
 */
export function ArchitecturalPlate({
  src,
  alt,
  aspectClass,
  objectPositionClass = 'object-center',
  loading = 'lazy',
}: ArchitecturalPlateProps) {
  return (
    <div className="overflow-hidden border border-[#141311]/15">
      <div data-clip-reveal className={`${aspectClass} relative overflow-hidden`}>
        <div
          data-parallax-wrap
          className="relative -top-[4%] h-[108%] w-full overflow-hidden"
        >
          <img
            src={src}
            alt={alt}
            loading={loading}
            className={`plate-zoom h-full w-full object-cover ${objectPositionClass}`}
          />
        </div>
      </div>
    </div>
  );
}
