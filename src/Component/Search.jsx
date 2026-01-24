import React from 'react';
import { Search } from 'lucide-react'; // Optional icon

const SearchCourse = () => {
  return (
    <div className="w-full bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-10">
          Search Courses
        </h2>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          {/* Category Dropdown */}
          <div className="w-full md:w-1/3">
            <select 
              className="w-full h-14 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-cyan-400 bg-white text-gray-600 appearance-none cursor-pointer"
              defaultValue=""
            >
              <option value="" disabled>Select Category</option>
              <option value="standard">Standard Groups</option>
              <option value="special">Special Group</option>
              <option value="private">Private Classes</option>
              <option value="corporate">Corporate Classes</option>
            </select>
          </div>

          {/* Placeholder for Second Select/Search */}
          <div className="w-full md:w-1/3">
            <input 
              type="text" 
              placeholder="Search by keywords..."
              className="w-full h-14 px-6 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-cyan-400 bg-white"
            />
          </div>

          {/* Search Button */}
          <button className="w-full md:w-auto px-10 h-14 bg-[#26d0e8] hover:bg-cyan-500 text-white font-bold rounded-full transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
             Search Courses
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchCourse;