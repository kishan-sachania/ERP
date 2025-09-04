import CRMNavLinks from "@/components/common/crm-nav-link";
import { DynamicTable } from "@/components/common/dynamic-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CRMDropOuts = () => {
  return (
    <div className="space-y-6">
      {/* crm nav links */}
      <CRMNavLinks />
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          DropOuts Management
        </h1>
        <p className="text-gray-600 mt-2">
          Manage and track your sales dropouts effectively.
        </p>
      </div>

      <Card className="text-black bg-gray-100 border-gray-200 shadow-sm w-full">
        <CardHeader>
          <CardTitle>DropOuts Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <DynamicTable
            data={[
              {
                id: "1",
                name: "John Smith",
                email: "john@company.com",
                status: "active",
                performance: 92,
              },
              {
                id: "2",
                name: "Jane Doe",
                email: "jane@company.com",
                status: "stop",
                performance: 75,
              },
            ]}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default CRMDropOuts;
