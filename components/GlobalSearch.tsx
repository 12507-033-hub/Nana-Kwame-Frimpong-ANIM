import React from 'react';
import { SearchResult } from '../types';

interface GlobalSearchProps {
  query: string;
  onQueryChange: (query: string) => void;
  results: SearchResult[];
  isSearching: boolean;
}

const ResultItem: React.FC<{ result: SearchResult }> = ({ result }) => (
    <li className="flex items-center p-3 hover:bg-gray-700 rounded-lg transition-colors duration-200 cursor-pointer">
        <div className="mr-4 text-gray-400">{result.icon}</div>
        <div className="flex-1">
            <p className="font-semibold text-white">{result.name}</p>
            <p className="text-sm text-gray-400">{result.pathOrInfo}</p>
        </div>
        <span className="text-xs font-mono bg-gray-600 text-gray-300 px-2 py-1 rounded-md">{result.type}</span>
    </li>
);

const GlobalSearch: React.FC<GlobalSearchProps> = ({ query, onQueryChange, results, isSearching }) => {
  const hasResults = results.length > 0;
  const hasQuery = query.trim().length > 0;

  return (
    <div className="mb-12">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search across apps, files, tasks, and code..."
          className="w-full bg-gray-800 border-2 border-gray-700 rounded-lg p-4 pl-6 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
        />
      </div>

      {hasQuery && (
        <div className="mt-4 bg-gray-800 rounded-lg shadow-xl max-h-[50vh] overflow-y-auto">
          {isSearching && <div className="p-4 text-center text-gray-400">Searching...</div>}
          {!isSearching && hasResults && (
            <ul>
              {results.map((result, index) => (
                <ResultItem key={`${result.type}-${index}`} result={result} />
              ))}
            </ul>
          )}
          {!isSearching && !hasResults && (
            <div className="p-8 text-center text-gray-500">
              <h3 className="text-lg font-semibold">No Results Found</h3>
              <p>Try adjusting your search terms.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GlobalSearch;