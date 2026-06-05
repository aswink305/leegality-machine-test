import { useEffect } from "react";
import { AiOutlineMenu, AiOutlineSearch } from "react-icons/ai";
import { FaShoppingCart } from "react-icons/fa";
import { IoPerson } from "react-icons/io5";
import { useLocation, useSearchParams } from "react-router";

export default function Navbar({ sidebarOpen, setSidebarOpen }) {
  let [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  const isProductDetails = location.pathname.startsWith("/product-details");
  const updateSearchQuery = (e) => {
    setSearchParams((prev) => {
      prev.set("search", e.target.value);
      return prev;
    });
  };
  useEffect(() => {
    if (isProductDetails) setSidebarOpen(false);
  }, [isProductDetails]);
  return (
    <header className="sticky top-0 z-50 h-16 bg-[#34445a] text-white px-4 flex items-center justify-between shadow">
      <div className="flex items-center gap-4">
        <button
          disabled={isProductDetails}
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="hover:bg-slate-800 p-2 rounded"
        >
          <AiOutlineMenu size={24} />
        </button>
      </div>

      <div className="hidden md:flex flex-1 max-w-2xl mx-10">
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
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 text-black outline-none"
            />
          </div>
        </div>
      </div>
      <div className="flex gap-[20px]">
        <button className="flex items-center gap-2">
          <FaShoppingCart size={22} />
        </button>
        <button className="flex items-center gap-2">
          <IoPerson size={22} />
        </button>
      </div>
    </header>
  );
}
