"use client";

import React from "react";
import { useState } from "react";

const AddItem = ({ setInventoryData, editingItem, setEditingItem }) => {
  const [name, setName] = useState(editingItem?.name || "");
  const [category, setCategory] = useState(editingItem?.category || "");
  const [price, setPrice] = useState(editingItem?.price || "");
  const [quantity, setQuantity] = useState(editingItem?.quantity || "");
  const [description, setDescription] = useState(
    editingItem?.description || "",
  );
  const [stockStatus, setStockStatus] = useState(
    editingItem?.stockStatus || "",
  );

  const clearForm = () => {
    setName("");
    setCategory("");
    setPrice("");
    setQuantity("");
    setDescription("");
    setStockStatus("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        category,
        price,
        quantity,
        description,
        stockStatus,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      console.log(data);
      setInventoryData((prev) => [...prev, data.data]);
      clearForm();
    }
  };

  const editItem = async () => {
    const response = await fetch(`/api/items/${editingItem._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        category,
        price,
        quantity,
        description,
        stockStatus,
      }),
    });
    if (response.ok) {
      const data = await response.json();
      setInventoryData((prev) =>
        prev.map((item) => (item._id === editingItem._id ? data.data : item)),
      );
      setEditingItem(null);
      clearForm();
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-6">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            {editingItem ? "Edit Item" : "Add Item"}
          </h2>
          <p className="text-gray-500 mt-1">
            {editingItem
              ? "Update the selected inventory item."
              : "Add a new product to your inventory."}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="MacBook Pro"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              required
            >
              <option value="">Select category</option>
              <option value="electronics">Electronics</option>
              <option value="clothing">Clothing</option>
              <option value="shoes">Shoes</option>
              <option value="home">Home</option>
              <option value="sports">Sports</option>
              <option value="books">Books</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Price
            </label>
            <input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              type="number"
              placeholder="19.99"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
             required
           />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Quantity
            </label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="10"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description
            </label>
            <textarea
              placeholder="Enter a short product description..."
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Stock Status
            </label>

            <select
              value={stockStatus}
              onChange={(e) => setStockStatus(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              required
            >
              <option value="">Select status</option>
              <option value="true">In Stock</option>
              <option value="false">Out of Stock</option>
            </select>
          </div>

          <div className="md:col-span-2 flex justify-end gap-3">
            <button
              type="submit"
              className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Add Item
            </button>

            {editingItem && (
              <button
                type="button"
                onClick={editItem}
                className="bg-green-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-green-700 transition"
              >
                Update Item
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddItem;
