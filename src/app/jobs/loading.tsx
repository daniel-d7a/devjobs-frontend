export default function JobsLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="h-16 animate-pulse rounded-xl border border-[#e4e4e7] bg-white" />
      <div className="mt-7 h-7 w-64 animate-pulse rounded-md bg-[#e4e4e7]" />
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            className="h-48 animate-pulse rounded-xl border border-[#e4e4e7] bg-white"
          />
        ))}
      </div>
    </div>
  );
}
