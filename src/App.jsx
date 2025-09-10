import axios from "axios";
import { useState } from "react";
import SearchBox from "./components/SearchBox";
import SearchResults from "./components/SearchResults";
import SearchHistory from "./components/SearchHistory";
import UserDetails from "./components/UserDetails";
import Loader from "./components/Loader";

function App() {
  const [results, setResults] = useState([]);
  const [user, setUser] = useState(null);
  const [history, setHistory] = useState(
    () => JSON.parse(localStorage.getItem("history")) || []
  );
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const searchUsers = async (term, pageNum = 1) => {
    if (!term) return;
    setLoading(true);
    setError("");
    setResults([]);
    setUser(null);

    try {
      const res = await axios.get("https://api.github.com/search/users", {
        params: { q: term, page: pageNum },
      });
      setResults(res.data.items || []);
    } catch (err) {
      if (err.response.status === 403) {
        setError("API rate limit exceeded. Please try again later.");
      } else {
        setError("An error occurred while fetching data.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (term) => {
    setQuery(term);
    searchUsers(term, 1);
    setPage(1);

    if (!history.includes(term)) {
      const updated = [term, ...history].slice(0, 5);
      setHistory(updated);
      localStorage.setItem("history", JSON.stringify(updated));
    }
  };

  const handleSelectUser = async (username) => {
    setLoading(true);
    setError("");
    setUser(null);
    setSelectedUser(username);

    try {
      const res = await axios.get(`https://api.github.com/users/${username}`);
      setUser(res.data);
    } catch {
      setError("Couldn't fetch user details.");
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    searchUsers(query, newPage);
  };

  return (
    <div className="flex h-screen font-sans">
      <div className="w-1/3 p-4 border-r border-gray-300 bg-gray-50">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-blue-600">
            GitHub User Finder
          </h1>
          <p className="text-gray-600 text-sm mt-1">
            Search GitHub users, explore their profiles and repositories.
          </p>
        </div>
        <SearchBox onSearch={handleSearch} />
        {error && <p className="text-red-500">{error}</p>}
        {loading ? (
          <Loader />
        ) : (
          <SearchResults
            results={results}
            onSelectUser={handleSelectUser}
            page={page}
            onPageChange={handlePageChange}
            selectedUser={selectedUser}
          />
        )}

        <SearchHistory history={history} onHistoryClick={handleSearch} />
      </div>

      <div className="flex-1 p-6 bg-white">
        {loading ? <Loader /> : <UserDetails user={user} />}
      </div>
    </div>
  );
}

export default App;
