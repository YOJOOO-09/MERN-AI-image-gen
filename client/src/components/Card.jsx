import React, { useState } from 'react';

import { download } from '../assets';
import { downloadImage } from '../utils';

const Card = ({ _id, name, prompt, photo, likes = 0, likedBy = [], category, tags = [] }) => {
  const [currentLikes, setCurrentLikes] = useState(likes);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = async (e) => {
    e.stopPropagation();
    try {
      const username = name || 'Anonymous'; // In real app, get from auth context
      const response = await fetch(`http://localhost:8080/api/v1/post/${_id}/like`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username }),
      });

      if (response.ok) {
        const result = await response.json();
        setCurrentLikes(result.data.likes);
        setIsLiked(!isLiked);
      }
    } catch (err) {
      console.error('Error liking post:', err);
    }
  };

  return (
    <div className="rounded-xl group relative shadow-card hover:shadow-cardhover card">
      <img
        className="w-full h-auto object-cover rounded-xl"
        src={photo}
        alt={prompt}
      />
      <div className="group-hover:flex flex-col max-h-[94.5%] hidden absolute bottom-0 left-0 right-0 bg-[#10131f] m-2 p-4 rounded-md">
        <p className="text-white text-sm overflow-y-auto prompt">{prompt}</p>

        {/* Category and Tags */}
        <div className="mt-2 flex flex-wrap gap-2">
          {category && (
            <span className="text-xs bg-[#6469ff] text-white px-2 py-1 rounded">
              {category}
            </span>
          )}
          {tags.map((tag, index) => (
            <span key={index} className="text-xs bg-gray-600 text-white px-2 py-1 rounded">
              #{tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full object-cover bg-green-700 flex justify-center items-center text-white text-xs font-bold">
              {name[0]}
            </div>
            <p className="text-white text-sm">{name}</p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Like Button */}
            <button 
              type="button" 
              onClick={handleLike}
              className="flex items-center gap-1 text-white"
            >
              <svg 
                className={`w-5 h-5 ${isLiked ? 'fill-red-500' : 'fill-none'} stroke-current`}
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
                />
              </svg>
              <span className="text-xs">{currentLikes}</span>
            </button>

            {/* Download Button */}
            <button 
              type="button" 
              onClick={() => downloadImage(_id, photo)} 
              className="outline-none bg-transparent border-none"
            >
              <img src={download} alt="download" className="w-6 h-6 object-contain invert" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
