import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { AiOutlineSearch } from "react-icons/ai";
import { useSearchParams } from "react-router";
import { getCategory } from "../../api/sidebar";

const BRANDS = ["Apple", "Samsung", "Huawei", "Xiaomi", "Oppo"];

function FilterCheckbox({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-2 text-sm text-[#31323b] cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        className="flex items-center justify-center w-4 h-4 rounded border border-gray-300 bg-white
        peer-checked:bg-[#378cef] peer-checked:border-[#378cef] transition-colors"
      >
        <svg
          className="w-3 h-3 text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
      {label}
    </label>
  );
}
function FilterRadio({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-2 text-sm text-[#31323b] cursor-pointer">
      <input
        type="radio"
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        className="w-4 h-4 rounded-full border border-gray-300 bg-white
        peer-checked:border-[#378cef] peer-checked:border-4 transition-colors"
      />
      {label}
    </label>
  );
}

export default function Sidebar({ sidebarOpen }) {
  let [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category");
  const selectedBrands = searchParams.getAll("brand");

  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");

  const { data: categories, isLoading: categoriesLoading } = useQuery({
    queryKey: ["category"],
    queryFn: () => getCategory(),
  });
  const updateSearchQuery = (e) => {
    setSearchParams((prev) => {
      prev.set("search", e.target.value);
      return prev;
    });
  };

  const setSingleValue = (key, value) => {
    setSearchParams((prev) => {
      if (prev.get(key) === value) prev.delete(key);
      else prev.set(key, value);
      return prev;
    });
  };

  const toggleMultiValue = (key, value) => {
    setSearchParams((prev) => {
      const values = prev.getAll(key);
      prev.delete(key);
      if (values.includes(value)) {
        values.filter((v) => v !== value).forEach((v) => prev.append(key, v));
      } else {
        [...values, value].forEach((v) => prev.append(key, v));
      }
      return prev;
    });
  };

  const applyPriceRange = () => {
    setSearchParams((prev) => {
      if (minPrice) prev.set("minPrice", minPrice);
      else prev.delete("minPrice");
      if (maxPrice) prev.set("maxPrice", maxPrice);
      else prev.delete("maxPrice");
      return prev;
    });
  };

  return (
    <aside
      className={`fixed top-16 left-0 h-[calc(100vh-64px)]
      bg-[#f3f3f4] shadow-sm transition-all duration-300 overflow-y-auto
      ${sidebarOpen ? "w-[280px]" : "w-0"}`}
    >
      {sidebarOpen && (
        <div className="p-2">
          <div className="hidden md:flex flex-1  mx-2">
            <div className="flex w-full bg-white rounded-md overflow-hidden">
              <div className="relative flex-1">
                <AiOutlineSearch
                  size={20}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="text"
                  onChange={(e) => {
                    updateSearchQuery(e);
                  }}
                  value={searchParams.get("search") || ""}
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 text-black outline-none"
                />
              </div>
            </div>
          </div>

          <h3 className="font-semibold m-3 mt-5 text-[#31323b]">Category</h3>
          <div className="flex flex-col gap-2 mx-3">
            {categoriesLoading ? (
              <p className="text-sm text-gray-500">Loading...</p>
            ) : categories?.length > 0 ? (
              categories.map((category) => (
                <FilterRadio
                  key={category.slug}
                  label={category.name}
                  checked={selectedCategory === category.slug}
                  onChange={() => setSingleValue("category", category.slug)}
                />
              ))
            ) : (
              <p className="text-sm text-gray-500">No categories found.</p>
            )}
          </div>

          <h3 className="font-semibold m-3 mt-5 text-[#31323b]">Price Range</h3>
          <div className="mx-3 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min"
                className="w-full px-3 py-2 text-sm text-black bg-white rounded-md outline-none"
              />
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max"
                className="w-full px-3 py-2 text-sm text-black bg-white rounded-md outline-none"
              />
            </div>
            <button
              type="button"
              onClick={applyPriceRange}
              className="w-full py-2 text-sm font-medium text-white bg-[#378cef] rounded-md hover:opacity-90"
            >
              Apply
            </button>
          </div>

          <h3 className="font-semibold m-3 mt-5 text-[#31323b]">Brands</h3>
          <div className="flex flex-col gap-2 mx-3 pb-5">
            {BRANDS.map((brand) => (
              <FilterCheckbox
                key={brand}
                label={brand}
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleMultiValue("brand", brand)}
              />
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
