import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DynamicTable from "@/components/common/dynamic-table";
import CRMNavLinks from "@/components/common/crm-nav-link";
import { CreateLeadForm } from "./components/form";
import { useApiPagination } from "@/hooks";
import { Plus } from "lucide-react";

// Mock API function
const fetchLeads = async (page: number, limit: number) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Mock data with pagination
  const allLeads = [
    { id: "1", name: "John Smith", email: "john@company.com", status: "active", performance: 92 },
    { id: "2", name: "Jane Doe", email: "jane@company.com", status: "stop", performance: 75 },
    { id: "3", name: "Mike Johnson", email: "mike@company.com", status: "active", performance: 88 },
    { id: "4", name: "Sarah Wilson", email: "sarah@company.com", status: "pending", performance: 65 },
    { id: "5", name: "David Brown", email: "david@company.com", status: "active", performance: 95 },
    { id: "6", name: "Lisa Davis", email: "lisa@company.com", status: "stop", performance: 70 },
    { id: "7", name: "Tom Miller", email: "tom@company.com", status: "active", performance: 82 },
    { id: "8", name: "Emma Garcia", email: "emma@company.com", status: "pending", performance: 78 },
    { id: "9", name: "Chris Lee", email: "chris@company.com", status: "active", performance: 90 },
    { id: "10", name: "Anna Taylor", email: "anna@company.com", status: "stop", performance: 73 },
  ];
  
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedData = allLeads.slice(startIndex, endIndex);
  
  return {
    data: paginatedData,
    total: allLeads.length,
    page,
    limit,
    totalPages: Math.ceil(allLeads.length / limit),
  };
};

const LeadComponent: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([]);
  
  const {
    data: leadsData,
    loading,
    error,
    pagination,
    goToPage,
    getVisiblePages,
  } = useApiPagination({
    apiCall: fetchLeads,
    itemsPerPage: 3, // Show 3 items per page for demo
    autoFetch: true,
  });

  const handleSelectionChange = (ids: (string | number)[]) => {
    setSelectedIds(ids);
  };

  const handleLeadCreated = (newLead: any) => {
    // In a real app, you would refetch the data or update the cache
    // For now, we'll just refresh the current page
    window.location.reload();
  };

  
                                                                                                                                       
  return (
    <div className="space-y-6">
       {/* crm nav links */}
       <CRMNavLinks />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Leads Management</h1>
          <p className="text-gray-600 mt-2">
            Manage and track your sales leads effectively.
          </p>                                                                                                    
        </div>
        <CreateLeadForm
          onLeadCreated={handleLeadCreated}
        />
      </div>

      <Card className="text-black bg-gray-100 border-gray-200 shadow-sm w-full">
        <CardHeader>
          <CardTitle>Leads Overview</CardTitle>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="text-red-500 text-center py-4">
              Error: {error}
            </div>
          )}
          <DynamicTable
            data={leadsData}
            enableSelection={true}
            onSelectionChange={handleSelectionChange}
            selectedIds={selectedIds}
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={goToPage}
            visiblePages={getVisiblePages()}
            hasNextPage={pagination.hasNextPage}
            hasPreviousPage={pagination.hasPreviousPage}
            loading={loading}
          />
        </CardContent>
      </Card>

    </div>
  );
};

export default LeadComponent;
