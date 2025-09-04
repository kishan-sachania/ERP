import { Calendar, Mail, Menu, Phone, Plus, ShoppingCart, Users, X, Table } from "lucide-react";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

const SideBar = ({isSidebarCollapsed, setIsSidebarCollapsed, setShowCreateLeadForm}: {isSidebarCollapsed: boolean, setIsSidebarCollapsed: (isSidebarCollapsed: boolean) => void, setShowCreateLeadForm: (showCreateLeadForm: boolean) => void}) => {
  return (
    <>
      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full bg-black text-white transition-all duration-300 ${
          isSidebarCollapsed ? "w-16" : "w-64"
        } p-6`}
      >
        <div className="flex items-center justify-between mb-8 mr-2">
          {!isSidebarCollapsed && (
            <div>
              <h1 className="text-xl font-bold">CRM Dashboard</h1>
              <p className="text-gray-400 text-sm">Sales Management</p>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="text-white hover:bg-purple-600 hover:text-white p-2  "
          >
            {isSidebarCollapsed ? (
              <Menu className="h-4 w-4" />
            ) : (
              <X className="h-4 w-4" />
            )}
          </Button>
        </div>

        <nav className="space-y-2">
          <Link to="/">
            <Button
              variant="ghost"
              className={`w-full text-white hover:bg-purple-600 hover:text-white ${
                isSidebarCollapsed ? "justify-center px-2" : "justify-start"
              }`}
            >
              <Users className={`h-4 w-4 ${!isSidebarCollapsed ? "mr-3" : ""}`} />
              {!isSidebarCollapsed && "Dashboard"}
            </Button>
          </Link>

          <Link to="/leads">
            <Button
              variant="ghost"
              className={`w-full text-white hover:bg-purple-600 hover:text-white ${
                isSidebarCollapsed ? "justify-center px-2" : "justify-start"
              }`}
            >
              <Users className={`h-4 w-4 ${!isSidebarCollapsed ? "mr-3" : ""}`} />
              {!isSidebarCollapsed && "Leads"}
            </Button>
          </Link>

          <Link to="/dynamic-tables">
            <Button
              variant="ghost"
              className={`w-full text-white hover:bg-purple-600 hover:text-white ${
                isSidebarCollapsed ? "justify-center px-2" : "justify-start"
              }`}
            >
              <Table className={`h-4 w-4 ${!isSidebarCollapsed ? "mr-3" : ""}`} />
              {!isSidebarCollapsed && "Dynamic Tables"}
            </Button>
          </Link>

          <Button
            variant="ghost"
            onClick={() => setShowCreateLeadForm(true)}
            className={`w-full text-white hover:bg-cutome-primary hover:text-white ${
              isSidebarCollapsed ? "justify-center px-2" : "justify-start"
            }`}
          >
            <Plus className={`h-4 w-4 ${!isSidebarCollapsed ? "mr-3" : ""}`} />
            {!isSidebarCollapsed && "Create Lead"}
          </Button>
          <Button
            variant="ghost"
            className={`w-full text-gray-400 hover:bg-gray-800 hover:text-white ${
              isSidebarCollapsed ? "justify-center px-2" : "justify-start"
            }`}
          >
            <Phone className={`h-4 w-4 ${!isSidebarCollapsed ? "mr-3" : ""}`} />
            {!isSidebarCollapsed && "Contacts"}
          </Button>
          <Button
            variant="ghost"
            className={`w-full text-gray-400 hover:bg-gray-800 hover:text-white ${
              isSidebarCollapsed ? "justify-center px-2" : "justify-start"
            }`}
          >
            <ShoppingCart
              className={`h-4 w-4 ${!isSidebarCollapsed ? "mr-3" : ""}`}
            />
            {!isSidebarCollapsed && "Orders"}
          </Button>
          <Button
            variant="ghost"
            className={`w-full text-gray-400 hover:bg-gray-800 hover:text-white ${
              isSidebarCollapsed ? "justify-center px-2" : "justify-start"
            }`}
          >
            <Calendar
              className={`h-4 w-4 ${!isSidebarCollapsed ? "mr-3" : ""}`}
            />
            {!isSidebarCollapsed && "Calendar"}
          </Button>
          <Button
            variant="ghost"
            className={`w-full text-gray-400 hover:bg-gray-800 hover:text-white ${
              isSidebarCollapsed ? "justify-center px-2" : "justify-start"
            }`}
          >
            <Mail className={`h-4 w-4 ${!isSidebarCollapsed ? "mr-3" : ""}`} />
            {!isSidebarCollapsed && "Email"}
          </Button>
        </nav>
      </div>
    </>
  );
};

export default SideBar;
