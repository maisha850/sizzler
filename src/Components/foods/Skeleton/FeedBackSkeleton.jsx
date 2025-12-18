const FeedbackSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 animate-pulse space-y-4">
      
      {/* Message Skeleton */}
      <div className="space-y-2">
        <div className="w-full h-4 bg-gray-200 rounded" />
        <div className="w-3/4 h-4 bg-gray-200 rounded" />
      </div>

      {/* Footer Skeleton */}
      <div className="flex items-center justify-between pt-2">
        <div className="w-24 h-4 bg-gray-200 rounded" />
        <div className="flex gap-2">
          <div className="w-16 h-7 bg-gray-200 rounded-lg" />
          <div className="w-16 h-7 bg-gray-200 rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export default FeedbackSkeleton;
