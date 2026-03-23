import React from 'react';
import { Link } from 'react-router-dom';

const Card = ({ caseItem, onDetailsClick, onUpdateClick, onDeleteClick }) => {
  // Check if caseItem exists before destructuring
  if (!caseItem) {
    return null;
  }

  const { id, name, photo_url, last_seen_location, last_seen_date, age, gender, status, priority } = caseItem;

  const handleDetailsClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onDetailsClick && typeof onDetailsClick === 'function') {
      onDetailsClick(caseItem);
    }
  };

  return (
    <div className="bg-gradient-to-br from-dark-blue to-gray-800 border-2 border-accent/30 shadow-lg rounded-xl overflow-hidden hover:shadow-2xl hover:border-accent/60 transform hover:scale-102 transition-all duration-300 max-w-sm">
      {/* ID Card Header */}
      <div className="bg-accent/20 border-b-2 border-accent/30 p-3">
        <div className="flex items-center justify-between">
          <div className="text-xs text-accent/70 uppercase tracking-wider font-semibold">
            Missing Child Report
          </div>
          <div className="flex items-center gap-2">
            <div className={`px-2 py-1 rounded text-xs font-bold ${
              status === 'found' ? 'bg-green-500/30 text-green-300' :
              status === 'matched' ? 'bg-blue-500/30 text-blue-300' :
              status === 'closed' ? 'bg-gray-500/30 text-gray-300' :
              'bg-red-500/30 text-red-300'
            }`}>
              {status || 'Missing'}
            </div>
            {priority && (
              <div className={`px-2 py-1 rounded text-xs font-bold ${
                priority === 'high' ? 'bg-red-600/30 text-red-300 border border-red-500/50' :
                priority === 'medium' ? 'bg-yellow-600/30 text-yellow-300 border border-yellow-500/50' :
                'bg-green-600/30 text-green-300 border border-green-500/50'
              }`}>
                {priority.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ID Card Body */}
      <div className="p-4">
        <div className="flex items-start gap-4">
          {/* Small Profile Image */}
          <div className="flex-shrink-0">
            <img 
              src={photo_url} 
              alt={name} 
              className="w-20 h-20 rounded-lg object-cover border-2 border-accent/50 shadow-md"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Basic Info */}
          <div className="flex-grow min-w-0">
            <h3 className="text-lg font-bold mb-1 text-accent truncate">{name || 'Unknown'}</h3>
            <div className="space-y-1 text-xs text-accent">
              {age && <p><span className="font-semibold">Age:</span> {age}</p>}
              {gender && <p><span className="font-semibold">Gender:</span> {gender}</p>}
              {last_seen_location && (
                <p className="truncate">
                  <span className="font-semibold">Location:</span> {last_seen_location}
                </p>
              )}
              {last_seen_date && (
                <p><span className="font-semibold">Date:</span> {last_seen_date}</p>
              )}
            </div>
          </div>
        </div>

        {/* Details Button */}
        <button
          onClick={handleDetailsClick}
          className="mt-4 w-full bg-accent/20 hover:bg-accent/30 text-accent font-semibold py-2 px-4 rounded-lg transition-colors duration-200 border border-accent/50 hover:border-accent/70"
        >
          View Details
        </button>
        <div className="flex justify-between mt-2">
          <Link to={`/case/${id}`} className="w-full mr-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 font-semibold py-2 px-4 rounded-lg transition-colors duration-200 border border-blue-500/50 hover:border-blue-500/70 text-center"> 
            Update
          </Link>
          <button
            onClick={() => onDeleteClick(id)}
            className="w-full ml-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 font-semibold py-2 px-4 rounded-lg transition-colors duration-200 border border-red-500/50 hover:border-red-500/70"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
