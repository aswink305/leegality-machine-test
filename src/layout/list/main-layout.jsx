import { useState } from "react";
import { Outlet } from "react-router";
import Navbar from "./navbar";
import Sidebar from "./sidebar";

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#fdfdfd]">
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="flex">
        <Sidebar sidebarOpen={sidebarOpen} />

        <main
          className={`flex-1 transition-all duration-300 p-5 ${
            sidebarOpen ? "ml-[280px]" : "ml-0"
          }`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
