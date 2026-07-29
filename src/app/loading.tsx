export default function Loading() {
  return (
    <div className="container-app py-16" aria-busy="true" aria-label="Memuat halaman">
      <div className="h-5 w-40 animate-pulse rounded bg-muted" />
      <div className="mt-5 h-14 max-w-3xl animate-pulse rounded bg-muted" />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-80 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    </div>
  );
}
