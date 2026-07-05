export default function HotelCardSkeleton() {
  return (
    <div className="animate-pulse bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">

      {/* Image skeleton */}
      <div className="w-full h-56 bg-gray-300 dark:bg-gray-700"></div>

      <div className="p-5 space-y-4">

        {/* Title */}
        <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>

        {/* Location */}
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>

        {/* Rating + price */}
        <div className="flex justify-between">
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/4"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/4"></div>
        </div>

        {/* Button */}
        <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded"></div>

      </div>
    </div>
  );
}