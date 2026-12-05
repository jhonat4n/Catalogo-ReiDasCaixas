export default function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" aria-label="Carregando produtos" aria-busy="true">{Array.from({ length: count }, (_, index) => <article key={index}><div className="aspect-[4/5] animate-pulse rounded-2xl bg-areia" /><div className="space-y-2.5 pt-4"><div className="h-2.5 w-1/4 animate-pulse rounded bg-areia" /><div className="h-5 w-3/4 animate-pulse rounded bg-areia" /><div className="h-4 w-1/5 animate-pulse rounded bg-areia" /></div></article>)}</div>;
}
