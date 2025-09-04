import React from "react";
import SideBar from "../common/side-bar";
import { Breadcrumbs } from "../common/bread-crumb";

interface MainLayoutProps {
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (collapsed: boolean) => void;
  setShowCreateLeadForm: (show: boolean) => void;
  children?: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({
  isSidebarCollapsed,
  setIsSidebarCollapsed,
  setShowCreateLeadForm,
  children,
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <SideBar
        isSidebarCollapsed={isSidebarCollapsed}
        setIsSidebarCollapsed={setIsSidebarCollapsed}
        setShowCreateLeadForm={setShowCreateLeadForm}
      />

      {/* Main Content */}
      <div
        className={`transition-all duration-300 p-6 ${
          isSidebarCollapsed ? "ml-16" : "ml-64"
        }`}
      >
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumbs />
        </div>

        {/* Page Content */}
        {children}
      </div>
    </div>
  );
};

export default MainLayout;
