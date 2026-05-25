export function LoadingSpinner({ className = 'w-5 h-5' }) {
  return (
    <svg className={`animate-spin text-primary-600 ${className}`} fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

export function PageLoader() {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <LoadingSpinner className="w-8 h-8" />
      <p className="text-sm text-gray-500">Loading...</p>
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="animate-pulse flex gap-4 items-center py-4 px-6 border-b border-gray-100">
      <div className="h-4 bg-gray-200 rounded w-1/4" />
      <div className="h-4 bg-gray-200 rounded w-1/6" />
      <div className="h-4 bg-gray-200 rounded w-1/8" />
      <div className="h-4 bg-gray-200 rounded w-1/6" />
      <div className="h-6 bg-gray-200 rounded-full w-16 ml-auto" />
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="card card-body animate-pulse">
      <div className="h-5 bg-gray-200 rounded w-1/3 mb-4" />
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-4 bg-gray-200 rounded w-5/6" />
        <div className="h-4 bg-gray-200 rounded w-4/6" />
      </div>
    </div>
  );
}
