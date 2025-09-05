
const CountryDetailShimmer = () => {
  return (
    <div className="min-h-[100vh] animate-pulse max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Flag placeholder */}
        <div
          className="w-full md:w-1/2 h-64 rounded-lg"
          style={{ backgroundColor: "var(--shimmer-line)" }}
        />

        {/* Country details */}
        <div className="flex-1 space-y-6">
          {/* Country name */}
          <div
            className="h-8 w-1/2 rounded"
            style={{ backgroundColor: "var(--shimmer-line)" }}
          />

          {/* Info sections */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div
                className="h-4 w-3/4 rounded"
                style={{ backgroundColor: "var(--shimmer-line)" }}
              />
              <div
                className="h-4 w-2/3 rounded"
                style={{ backgroundColor: "var(--shimmer-line)" }}
              />
              <div
                className="h-4 w-1/2 rounded"
                style={{ backgroundColor: "var(--shimmer-line)" }}
              />
            </div>
            <div className="space-y-3">
              <div
                className="h-4 w-3/4 rounded"
                style={{ backgroundColor: "var(--shimmer-line)" }}
              />
              <div
                className="h-4 w-2/3 rounded"
                style={{ backgroundColor: "var(--shimmer-line)" }}
              />
              <div
                className="h-4 w-1/2 rounded"
                style={{ backgroundColor: "var(--shimmer-line)" }}
              />
            </div>
          </div>

          {/* Border countries */}
          <div className="flex flex-wrap gap-2 mt-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-8 w-20 rounded"
                style={{ backgroundColor: "var(--shimmer-line)" }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetailShimmer;
