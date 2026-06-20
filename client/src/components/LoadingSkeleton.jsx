/**
 * LoadingSkeleton Component
 * Displays shimmer loading placeholders
 */
export const CardSkeleton = () => (
  <div className="glass-card p-5 space-y-3">
    <div className="flex items-center gap-3">
      <div className="skeleton w-11 h-11 rounded-xl" />
      <div className="flex-1 space-y-2">
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-3 w-1/2 rounded" />
      </div>
    </div>
    <div className="skeleton h-3 w-full rounded" />
    <div className="skeleton h-3 w-4/5 rounded" />
    <div className="flex gap-2 pt-1">
      <div className="skeleton h-6 w-20 rounded-full" />
      <div className="skeleton h-6 w-16 rounded-full" />
    </div>
  </div>
);

export const StatSkeleton = () => (
  <div className="glass-card p-5 space-y-3">
    <div className="skeleton w-11 h-11 rounded-xl" />
    <div className="skeleton h-8 w-16 rounded" />
    <div className="skeleton h-3 w-24 rounded" />
  </div>
);

export const ChartSkeleton = () => (
  <div className="glass-card p-6 space-y-4">
    <div className="skeleton h-5 w-40 rounded" />
    <div className="skeleton h-48 w-full rounded-xl" />
  </div>
);

export const TableRowSkeleton = () => (
  <tr>
    {[...Array(5)].map((_, i) => (
      <td key={i} className="px-4 py-3">
        <div className="skeleton h-4 rounded w-full" />
      </td>
    ))}
  </tr>
);

export default CardSkeleton;
