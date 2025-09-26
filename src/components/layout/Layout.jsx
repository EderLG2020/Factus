import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div
      className="h-screen w-screen overflow-hidden transition-colors duration-500
        bg-cover bg-center bg-no-repeat flex relative"
      style={{ backgroundImage: "url('./satoru.webp')" }}
    >
      {/* Sidebar fijo */}
      <div className="h-full z-40">
        <Sidebar isOpen={isSidebarOpen} />
      </div>

      {/* Contenedor principal */}
      <div className="flex flex-col flex-1 h-full">
        {/* Navbar (ocupa solo el espacio restante, respeta sidebar) */}
        <div className="sticky top-0 z-50">
          <Navbar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        </div>

        {/* Main debajo */}
        <main
          className="flex-1 overflow-y-auto p-6 
            bg-white dark:bg-slate-900 dark:text-white  
            transition-colors duration-500"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
