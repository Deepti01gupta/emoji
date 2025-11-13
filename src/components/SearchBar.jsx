import React from "react";
import { Search } from "lucide-react";

const SearchBar = ({ searchTerm, onSearchChange }) => (
  <div className="w-full max-w-xl mx-auto mb-8 sticky top-0 z-10 p-4 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg">
    <div className="relative">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
      <input
        type="text"
        placeholder="Search meme"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full py-3 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-150 ease-in-out text-gray-800"
      />
    </div>
  </div>
);

export default SearchBar;
