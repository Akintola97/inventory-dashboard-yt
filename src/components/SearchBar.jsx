import React from "react";

const SearchBar = ({
  searchData,
  setSearchData,
  setCategory,
  category,
  stock,
  setStock,
}) => {
  return (
    <div className="w-full max-w-6xl mx-auto px-6 pt-10 pb-6">
      <div className="mb-6">
        <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
          Inventory
        </p>
        <h1 className="text-4xl font-bold text-gray-900 mt-1">
          Inventory Manager
        </h1>
        <p className="text-gray-500 mt-2">
          Search, filter, and manage your inventory.
        </p>
      </div>

      <form className="w-full">
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="text"
            placeholder="Search products..."
            value={searchData}
            onChange={(e) => setSearchData(e.target.value)}
            className="flex-1 bg-white border border-gray-300 rounded-xl px-5 py-3 text-gray-900 outline-none shadow-sm focus:ring-blue-500"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-white border border-gray-300 rounded-xl px-5 py-3 text-gray-700 outline-none shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="shoes">Shoes</option>
            <option value="home">Home</option>
            <option value="sports">Sports</option>
            <option value="books">Books</option>
            <option value="other">Other</option>
          </select>
          <select
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="bg-white border border-gray-300 rounded-xl px-5 py-3 text-gray-700 outline-none shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All Stock</option>
            <option value="true">In Stock</option>
            <option value="false">Out of Stock</option>
          </select>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
