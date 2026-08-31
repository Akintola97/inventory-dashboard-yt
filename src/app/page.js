"use client";

import AddItem from "@/components/AddItem";
import ItemsList from "@/components/ItemsList";
import SearchBar from "@/components/SearchBar";
import { useState, useEffect } from "react";

export default function Home() {
  const [inventoryData, setInventoryData] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [searchData, setSearchData] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("");

  useEffect(() => {
    const getData = async () => {
      const response = await fetch("/api/items", {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.ok) {
        const data = await response.json();
        setInventoryData(data.data);
      }
    };
    getData();
  }, []);

  const filteredData = inventoryData.filter(
    (data) =>
      data.name.toLowerCase().includes(searchData.toLowerCase()) &&
      (category === "" || data.category === category) &&
      (stock === "" || data.stockStatus === stock),
  );

  return (
    <div>
      <SearchBar
        searchData={searchData}
        setSearchData={setSearchData}
        setCategory={setCategory}
        category={category}
        stock={stock}
        setStock={setStock}
      />
      <AddItem
        key={editingItem?._id || "new"}
        setInventoryData={setInventoryData}
        setEditingItem={setEditingItem}
        editingItem={editingItem}
      />
      <ItemsList
        setInventoryData={setInventoryData}
        inventoryData={filteredData}
        setEditingItem = {setEditingItem}
      />
    </div>
  );
}
