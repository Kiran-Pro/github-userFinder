import React from "react";

const SearchResults = ({
  results,
  onSelectUser,
  page,
  onPageChange,
  selectedUser,
}) => {
  if (!results) return null;

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3">Search Results</h3>

      {results.length === 0 ? (
        <p className="text-gray-500 italic">No users found.</p>
      ) : (
        <div className="space-y-3">
          {results.map((user) => (
            <div
              key={user.id}
              onClick={() => onSelectUser(user.login)}
              className={`flex items-center p-3 rounded-lg shadow cursor-pointer transition
                ${
                  selectedUser === user.login
                    ? "bg-blue-100 border border-blue-500"
                    : "bg-white hover:bg-blue-50"
                }`}
            >
              <img
                src={user.avatar_url}
                alt={user.login}
                className="w-12 h-12 rounded-full border"
              />
              <div className="ml-4">
                <p className="font-semibold text-gray-800">{user.login}</p>
                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()} // prevent triggering select
                  className="text-sm text-blue-500 hover:underline"
                >
                  View GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {results.length > 0 && (
        <div className="flex items-center justify-between mt-5">
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg disabled:opacity-50 hover:bg-gray-300 transition"
          >
            Previous
          </button>
          <span className="text-gray-600 font-medium">Page {page}</span>
          <button
            onClick={() => onPageChange(page + 1)}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default React.memo(SearchResults);
