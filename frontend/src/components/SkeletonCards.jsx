// Placeholder cards while the menu loads; text stays for screen readers.
export default function SkeletonCards({ count = 3 }) {
  return (
    <div role="status" aria-label="Loading menu">
      <span className="sr-only">Loading menu...</span>
      <div className="grid md:grid-cols-3 gap-6" aria-hidden="true">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="border rounded-xl p-5 shadow">
            <div className="skeleton h-6 w-2/3"></div>
            <div className="skeleton h-4 w-full mt-3"></div>
            <div className="skeleton h-4 w-1/2 mt-2"></div>
            <div className="skeleton h-9 w-28 mt-4"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
