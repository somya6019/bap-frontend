import { useState } from "react";
import { SideMenu } from "./Sidemenu";
import { TopBar } from "./TopHeader";
import { Outlet } from "react-router-dom";

import "./MainLayout.css";


export const MainLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="admin-panel">
      {/* Sidebar */}
      <SideMenu
        isMobileMenuOpen={isMobileMenuOpen}
        sidebarOpen={sidebarOpen}
        closeMobileMenu={closeMobileMenu}
      />
 
      {/* Top header */}
      <TopBar
        toggleMobileMenu={toggleMobileMenu}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main Content */}
      <main className={`main-content ${!sidebarOpen ? "expanded" : ""}`}>
        <Outlet />
      </main>

    </div>
  );
};
