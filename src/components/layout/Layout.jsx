import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div
      className="h-screen w-screen overflow-hidden transition-colors duration-500
        bg-cover bg-center bg-no-repeat flex relative select-none"
      style={{ backgroundImage: "url('./satoru.webp')" }}
    >
      {/* Sidebar fijo */}
      <div className="h-full z-40">
        <Sidebar isOpen={isSidebarOpen} />
      </div>

      <div className="flex flex-col flex-1 h-full">
        <div className="sticky top-0 z-50">
          <Navbar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        </div>

        <main
          className="flex-1 overflow-y-auto px-6 
            bg-white dark:bg-slate-900 dark:text-white  
            transition-colors duration-500 select-none"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
