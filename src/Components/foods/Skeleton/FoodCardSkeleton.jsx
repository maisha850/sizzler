const FoodCardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <div className="animate-pulse">
        
        {/* Image */}
        <div className="w-full h-52 bg-gray-200" />

        {/* Content */}
        <div className="p-4 space-y-3">
          <div className="h-4 w-24 bg-gray-200 rounded" />
          <div className="h-5 w-3/4 bg-gray-200 rounded" />
          <div className="h-6 w-20 bg-gray-200 rounded" />

          <div className="flex gap-3 pt-2">
            <div className="h-10 flex-1 bg-gray-200 rounded-lg" />
            <div className="h-10 flex-1 bg-gray-200 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodCardSkeleton;
