import React from 'react';
import { Link } from 'react-router-dom';

const SimilarityResults = ({ results, searched }) => {
  if (!searched) {
    return null;
  }

  if (results.length === 0) {
    return (
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4 text-accent">Potential Matches</h2>
        <p className="text-gray-custom">No matches found.</p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4 text-accent">Potential Matches</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.map(({ caseData, similarity }) => (
          <div key={caseData.id} className="bg-dark-surface/50 rounded-lg p-4 border border-dark-muted">
            <img src={caseData.photo_url} alt={caseData.name} className="w-full h-48 object-cover rounded-lg mb-4" />
            <h3 className="font-bold text-accent mb-1">{caseData.name}</h3>
            <p className="text-gray-custom">Similarity: {Math.round((1 - similarity) * 100)}%</p>
            <Link to={`/case/${caseData.id}`} className="text-blue-500 hover:underline mt-2 block">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SimilarityResults;
