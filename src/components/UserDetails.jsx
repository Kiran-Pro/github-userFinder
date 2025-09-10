import React from "react";

const UserDetails = ({ user }) => {
  if (!user)
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        Select a user to see details
      </div>
    );
  console.log(user);

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-6 space-y-4 border">
      <div className="flex flex-col items-center text-center">
        <img
          src={user.avatar_url}
          alt={user.login}
          className="w-32 h-32 rounded-full border-4 border-blue-500 shadow-md"
        />
        <h2 className="mt-3 text-2xl font-bold text-gray-800">
          {user.name || user.login}
        </h2>
        <p className="text-gray-500">@{user.login}</p>
      </div>

      {user.bio && (
        <p className="text-gray-700 text-center italic">“{user.bio}”</p>
      )}

      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-xl font-semibold">{user.public_repos}</p>
          <p className="text-sm text-gray-500">Repos</p>
        </div>
        <div>
          <p className="text-xl font-semibold">{user.followers}</p>
          <p className="text-sm text-gray-500">Followers</p>
        </div>
        <div>
          <p className="text-xl font-semibold">{user.following}</p>
          <p className="text-sm text-gray-500">Following</p>
        </div>
      </div>

      <div className="flex items-center justify-center text-gray-600">
        <span className="mr-2">📍</span>
        {user.location || "Unknown"}
      </div>

      <div className="flex justify-center">
        <a
          href={user.html_url}
          target="_blank"
          rel="noreferrer"
          className="px-6 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
        >
          Visit GitHub Profile
        </a>
      </div>
    </div>
  );
};

export default React.memo(UserDetails);
