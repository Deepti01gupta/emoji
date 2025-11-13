import { useEffect, useState, useCallback } from "react";
import SearchBar from "./components/SearchBar";
import MemeCard from "./components/MemeCard";
import { Loader2 } from "lucide-react";

function App() {
  const [memes, setMemes] = useState([]);
  const [filteredMemes, setFilteredMemes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    const fetchMemes = async () => {
      setLoading(true);
      try {
        const res = await fetch("https://api.imgflip.com/get_memes");
        const data = await res.json();
        setMemes(data.data.memes);
      } catch (error) {
        console.error("Failed to fetch memes:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMemes();
  }, []);

  const handleSearchChange = useCallback(
    (query) => {
      const lowerCaseQuery = query.toLowerCase();
      setSearch(lowerCaseQuery);
      setInitialLoad(false);

      if (lowerCaseQuery.trim() === "") {
        setFilteredMemes([]);
      } else {
        const results = memes.filter((meme) =>
          meme.name.toLowerCase().includes(lowerCaseQuery)
        );
        setFilteredMemes(results);
      }
    },
    [memes]
  );

  return (
    <div className="min-h-screen **bg-blue-50** flex flex-col items-center justify-center text-center px-4">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-3 drop-shadow-sm">
          🎨 Meme
        </h1>
        <p className="text-xl text-purple-600 font-semibold tracking-wide">
          Find your next viral template!
        </p>
      </div>

      {/* Search Bar */}
      <div className="w-full max-w-xl mb-8">
        <SearchBar searchTerm={search} onSearchChange={handleSearchChange} />
      </div>

      {/* Loading */}
      {loading && (
        <div className="mt-10 flex flex-col items-center text-gray-500">
          <Loader2 className="h-8 w-8 animate-spin text-purple-500 mb-3" />
          <p className="text-lg">Loading templates...</p>
        </div>
      )}

      {/* No results */}
      {!loading && !initialLoad && filteredMemes.length === 0 && search.trim() !== "" && (
        <p className="mt-10 text-xl text-gray-500">
          No memes found for "<span className="font-semibold">{search}</span>"
        </p>
      )}

      {/* Meme Grid */}
      {!loading && filteredMemes.length > 0 && (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-7xl px-4">
          {filteredMemes.map((meme) => (
            <MemeCard key={meme.id} meme={meme} />
          ))}
        </div>
      )}

      {/* Initial Prompt */}
      {!loading && initialLoad && (
        <p className="mt-10 text-lg text-gray-500 italic">
          Start typing to see meme templates 😄
        </p>
      )}
    </div>
  );
}

export default App;
