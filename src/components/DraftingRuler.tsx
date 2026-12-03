export function DraftingRuler() {
  const ticks = Array.from({ length: 36 }, (_, idx) => idx);
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none hidden md:flex flex-col justify-between py-6 w-7 border-r border-[#B08D57]/20"
    >
      {ticks.map((tick) => {
        const isMajor = tick % 5 === 0;
        return (
          <span
            key={tick}
            className="block bg-[#B08D57]"
            style={{
              height: '1px',
              width: isMajor ? '18px' : '9px',
              opacity: isMajor ? 0.65 : 0.3,
            }}
          />
        );
      })}
    </div>
  );
}
