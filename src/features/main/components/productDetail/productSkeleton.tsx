export default function ProductSkeleton() {
  return (
    <div aria-busy className="grid w-full animate-pulse grid-cols-2 gap-8 max-lg:grid-cols-1">
      <div className="aspect-[4/5] rounded-[20px] bg-light-surface-muted max-md:aspect-square" />
      <div className="flex flex-col gap-4">
        <div className="h-4 w-1/3 rounded bg-light-surface-muted" />
        <div className="h-10 w-2/3 rounded bg-light-surface-muted" />
        <div className="h-20 w-full rounded bg-light-surface-muted" />
        <div className="h-12 w-full rounded-[12px] bg-light-surface-muted" />
      </div>
    </div>
  );
}
