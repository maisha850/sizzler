const FeedbackCard = ({ feedback }) => {
  const { message, date } = feedback;

  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 space-y-4">
      
      {/* Message */}
      <p className="text-gray-800 text-base leading-relaxed">
        {message}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-sm text-gray-500">
          {formattedDate}
        </span>

        <div className="flex gap-2">
          <button className="px-4 py-1.5 text-sm rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition">
            Edit
          </button>

          <button className="px-4 py-1.5 text-sm rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackCard;
