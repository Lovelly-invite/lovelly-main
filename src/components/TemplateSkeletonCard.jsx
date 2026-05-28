export default function TemplateSkeletonCard() {
  return (
    <div className="rounded-xl overflow-hidden bg-card border border-border/50 animate-pulse">
      <div className="aspect-[3/4] bg-secondary/60" />
      <div className="p-4 flex justify-between items-center">
        <div className="space-y-1.5">
          <div className="h-3 w-24 bg-secondary/80 rounded" />
          <div className="h-2.5 w-16 bg-secondary/60 rounded" />
        </div>
        <div className="h-3 w-20 bg-secondary/80 rounded" />
      </div>
    </div>
  );
}