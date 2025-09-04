import React, { useState } from "react";
import MainLayout from "./main-layout";
import { Outlet } from "react-router-dom";

const LayoutWrapper: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showCreateLeadForm, setShowCreateLeadForm] = useState(false);

  return (
    <MainLayout
      isSidebarCollapsed={isSidebarCollapsed}
      setIsSidebarCollapsed={setIsSidebarCollapsed}
      setShowCreateLeadForm={setShowCreateLeadForm}
    >
      <Outlet context={{ showCreateLeadForm, setShowCreateLeadForm }} />
    </MainLayout>
  );
};

export default LayoutWrapper;
