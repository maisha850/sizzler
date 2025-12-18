import Image from "next/image";

const ReviewCard = ({ reviewData }) => {
  const { user, photo, rating, review, likes, date } = reviewData;

  // Native JS date format
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 space-y-4">
      
      {/* Header */}
      <div className="flex items-center gap-4">
        
        <Image 
         width={56}
          height={56}
        src={photo}
          alt={user}
         
          className="w-12 h-12 rounded-full object-cover"></Image>

        <div className="flex-1">
          <h4 className="font-semibold text-gray-800">{user}</h4>
          <p className="text-sm text-gray-500">{formattedDate}</p>
        </div>
      </div>

      {/* Rating (Text stars) */}
      <div className="text-yellow-400 text-lg">
        {"★".repeat(rating)}
        <span className="text-gray-300">
          {"★".repeat(5 - rating)}
        </span>
      </div>

      {/* Review Text */}
      <p className="text-gray-700 leading-relaxed">
        {review}
      </p>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <button className="px-4 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition">
          ❤️ Like
        </button>

        <span className="text-sm text-gray-500">
          {likes.length} likes
        </span>
      </div>
    </div>
  );
};

export default ReviewCard;
