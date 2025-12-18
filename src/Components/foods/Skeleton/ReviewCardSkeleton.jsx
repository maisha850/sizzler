const ReviewCardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 animate-pulse space-y-4">
      
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gray-200 rounded-full" />
        <div className="flex-1 space-y-2">
          <div className="w-32 h-4 bg-gray-200 rounded" />
          <div className="w-24 h-3 bg-gray-200 rounded" />
        </div>
      </div>

      {/* Rating */}
      <div className="w-32 h-5 bg-gray-200 rounded" />

      {/* Review */}
      <div className="space-y-2">
        <div className="w-full h-4 bg-gray-200 rounded" />
        <div className="w-full h-4 bg-gray-200 rounded" />
        <div className="w-3/4 h-4 bg-gray-200 rounded" />
      </div>

      {/* Like */}
      <div className="w-24 h-8 bg-gray-200 rounded-full" />
    </div>
  );
};

export default ReviewCardSkeleton;
