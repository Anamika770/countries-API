function ShimmerCard() {
  return (
    <div
      className="rounded-lg shadow-md overflow-hidden animate-pulse"
      style={{ backgroundColor: "var(--shimmer-card-bg)" }}
    >
      {/* Flag Placeholder */}
      <div className="h-40" style={{ backgroundColor: "var(--shimmer-line)" }}></div>

      {/* Text placeholders */}
      <div className="p-4 space-y-3">
        <div className="h-6 rounded w-2/3" style={{ backgroundColor: "var(--shimmer-line)" }}></div>
        <div className="h-4 rounded w-3/4" style={{ backgroundColor: "var(--shimmer-line)" }}></div>
        <div className="h-4 rounded w-1/2" style={{ backgroundColor: "var(--shimmer-line)" }}></div>
        <div className="h-4 rounded w-1/3" style={{ backgroundColor: "var(--shimmer-line)" }}></div>
      </div>
    </div>
  );
}

export default function ShimmerCardList() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 20 }).map((_, i) => (
        <ShimmerCard key={i} />
      ))}
    </div>
  );
}
