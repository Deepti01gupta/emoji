
import React from "react";

const MemeCard = React.memo(({ meme }) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-[1.03] transition duration-300 ease-in-out border border-gray-200">
    {/* Image Container */}
    <div className="p-4 bg-gray-50 flex items-center justify-center h-48 sm:h-64 border-b border-gray-100">
      <img
        src={meme.url}
        alt={meme.name}
        loading="lazy"
        className="object-contain max-h-full max-w-full w-auto h-auto rounded-lg shadow-md"
      />
    </div>
    {/* Info Container */}
    <div className="p-4 bg-white">
      <h3 className="text-lg font-extrabold text-gray-900 truncate mb-1">
        {meme.name}
      </h3>
      <p className="text-sm text-purple-600 font-medium">
        Boxes: {meme.box_count}
      </p>
      <p className="text-xs text-gray-500 mt-1">
        ID: {meme.id} | Dimensions: {meme.width}x{meme.height}
      </p>
    </div>
  </div>
));

export default MemeCard;









