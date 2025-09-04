import React, { useState } from "react";
import { DynamicTable } from "./dynamic-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Sample data
const sampleData = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    company: "Acme Corp",
    status: "Active",
    role: "Admin",
    lastLogin: "2024-01-15",
    amount: "$1,250.00"
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    company: "Tech Solutions",
    status: "Pending",
    role: "User",
    lastLogin: "2024-01-14",
    amount: "$850.00"
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    company: "Global Inc",
    status: "Active",
    role: "Manager",
    lastLogin: "2024-01-15",
    amount: "$2,100.00"
  },
  {
    id: 4,
    name: "Alice Brown",
    email: "alice@example.com",
    company: "StartupXYZ",
    status: "Inactive",
    role: "User",
    lastLogin: "2024-01-10",
    amount: "$650.00"
  },
  {
    id: 5,
    name: "Charlie Wilson",
    email: "charlie@example.com",
    company: "Enterprise Ltd",
    status: "Active",
    role: "Admin",
    lastLogin: "2024-01-15",
    amount: "$1,800.00"
  }
];

export function DynamicTableDemo() {
  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([]);
  const [selectedCount, setSelectedCount] = useState(0);

  const handleSelectionChange = (ids: (string | number)[], count: number) => {
    setSelectedIds(ids);
    setSelectedCount(count);
    console.log("Selected IDs:", ids);
    console.log("Selected Count:", count);
  };

  const handleBulkAction = (action: string) => {
    console.log(`Performing ${action} on:`, selectedIds);
    // Here you would implement the actual bulk action
    alert(`${action} performed on ${selectedCount} items`);
  };

  const clearSelection = () => {
    setSelectedIds([]);
    setSelectedCount(0);
  };

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold">Dynamic Table with Selection Demo</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Users Table with Selection</CardTitle>
        </CardHeader>
        <CardContent>
          <DynamicTable
            data={sampleData}
            enableSelection={true}
            onSelectionChange={handleSelectionChange}
            selectedIds={selectedIds}
            className="mb-4"
          />
          
          {/* Selection Actions */}
          {selectedCount > 0 && (
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-800">
                    <strong>{selectedCount}</strong> item{selectedCount !== 1 ? 's' : ''} selected
                  </p>
                  <p className="text-xs text-blue-600">
                    Selected IDs: {selectedIds.join(', ')}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    onClick={() => handleBulkAction('Export')} 
                    size="sm" 
                    variant="outline"
                  >
                    Export Selected
                  </Button>
                  <Button 
                    onClick={() => handleBulkAction('Delete')} 
                    size="sm" 
                    variant="destructive"
                  >
                    Delete Selected
                  </Button>
                  <Button 
                    onClick={() => handleBulkAction('Update Status')} 
                    size="sm" 
                    variant="outline"
                  >
                    Update Status
                  </Button>
                  <Button 
                    onClick={clearSelection} 
                    size="sm" 
                    variant="ghost"
                  >
                    Clear Selection
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Table without selection */}
      <Card>
        <CardHeader>
          <CardTitle>Users Table without Selection</CardTitle>
        </CardHeader>
        <CardContent>
          <DynamicTable
            data={sampleData}
            enableSelection={false}
            className="mb-4"
          />
        </CardContent>
      </Card>
    </div>
  );
}
