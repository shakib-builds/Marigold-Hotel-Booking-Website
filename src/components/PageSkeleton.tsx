/**
 * Placeholder shown while a room or offer page loads: a hero block and text lines in the
 * page's own shapes, with a soft shimmer. Keeps the page height so the footer doesn't jump.
 */
export function PageSkeleton({ height }: { height: number }) {
  const bar = "skeleton rounded-[4px]";
  return (
    <div style={{ height }} aria-busy="true" aria-label="Loading" role="status" className="flex flex-col">
      <div className="skeleton h-[720px] w-full" />
      <div className="flex gap-[clamp(48px,6.667vw,96px)] px-[48px] pt-[120px]">
        <div className="flex min-w-0 flex-1 flex-col gap-[20px]">
          <div className={`${bar} h-[16px] w-[160px]`} />
          <div className={`${bar} h-[56px] w-[70%]`} />
          <div className={`${bar} h-[56px] w-[45%]`} />
          <div className="h-[12px]" />
          <div className={`${bar} h-[18px] w-full`} />
          <div className={`${bar} h-[18px] w-[92%]`} />
          <div className={`${bar} h-[18px] w-[80%]`} />
        </div>
        <div className={`${bar} h-[480px] w-[clamp(320px,33vw,480px)] shrink-0`} />
      </div>
    </div>
  );
}
