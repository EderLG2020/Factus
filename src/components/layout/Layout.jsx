import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div
      className="flex h-screen overflow-hidden transition-colors  duration-500
        bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: "url('./satoru.webp')" }}
    >
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} className="relative" />

      {/* Contenedor principal */}
      <div className="flex flex-col flex-1 relative">
        <Navbar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

        <main
          className="flex-1 overflow-y-auto p-6 
            bg-white dark:bg-slate-900 dark:text-white  
            transition-colors duration-500"
        >
          <div>{children}</div>
        </main>
      </div>
    </div>
  );
}
