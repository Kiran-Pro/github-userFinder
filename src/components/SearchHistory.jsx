import React from "react";

const SearchHistory = ({ history, onHistoryClick }) => {
  if (history.length === 0) return null;

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-2">Search History</h3>
      <div className="space-y-1">
        {history.map((term, idx) => (
          <p
            key={idx}
            onClick={() => onHistoryClick(term)}
            className="text-blue-500 cursor-pointer hover:underline"
          >
            {term}
          </p>
        ))}
      </div>
    </div>
  );
};

export default React.memo(SearchHistory);
