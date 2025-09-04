import { useState } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  MoreHorizontal,
  Edit,
  Eye,
  TrendingUp,
  TrendingDown,
  ChevronsLeftRight,
  X,
  Package,
  DollarSign,
  Factory,
  Truck,
  Percent,
} from "lucide-react";

// Define different data types for different sections
interface LeadData {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: "new" | "contacted" | "qualified" | "proposal";
  value: string;
  lastContact: string;
  trend: "up" | "down";
  change: string;
}

interface SalesData {
  id: string;
  product: string;
  quantity: number;
  amount: string;
  date: string;
  status: "completed" | "pending" | "cancelled";
  trend: "up" | "down";
  change: string;
}

interface WorkOrderData {
  id: string;
  orderNumber: string;
  customer: string;
  product: string;
  quantity: number;
  status: "open" | "in-progress" | "completed";
  dueDate: string;
  priority: "high" | "medium" | "low";
}

interface StockData {
  id: string;
  item: string;
  type: "raw-material" | "finished-goods";
  quantity: number;
  unit: string;
  value: string;
  location: string;
  lastUpdated: string;
}

interface ReceivableData {
  id: string;
  customer: string;
  invoiceNumber: string;
  amount: string;
  dueDate: string;
  status: "overdue" | "due-soon" | "current";
  daysOverdue: number;
}

interface DeliveryData {
  id: string;
  orderNumber: string;
  customer: string;
  product: string;
  scheduledDate: string;
  actualDate: string;
  status: "on-time" | "delayed" | "early";
  delayDays: number;
}

interface ProductionData {
  id: string;
  machine: string;
  product: string;
  plannedHours: number;
  actualHours: number;
  efficiency: number;
  status: "running" | "idle" | "maintenance";
  utilization: number;
}

interface ProfitData {
  id: string;
  product: string;
  revenue: string;
  cost: string;
  profit: string;
  margin: number;
  period: string;
  trend: "up" | "down";
  change: string;
}

type TableData = LeadData | SalesData | WorkOrderData | StockData | ReceivableData | DeliveryData | ProductionData | ProfitData;

const TableWrapper = ({
  section,
  selectedSections,
  setSelectedSections,
}: {
  key: number;
  section: string;
  selectedSections: string[];
  setSelectedSections: (sections: string[]) => void;
}) => {

  const [isResizing, setIsResizing] = useState(false);

  // Generate dynamic data based on section
  const generateTableData = (section: string): TableData[] => {
    switch (section) {
      case "new-leads-week":
        return [
          {
            id: "1",
            name: "John Smith",
            company: "Tech Corp",
            email: "john@techcorp.com",
            phone: "+1 (555) 123-4567",
            status: "new",
            value: "$25,000",
            lastContact: "2 hours ago",
            trend: "up",
            change: "+12%",
          },
          {
            id: "2",
            name: "Sarah Johnson",
            company: "Design Studio",
            email: "sarah@designstudio.com",
            phone: "+1 (555) 987-6543",
            status: "qualified",
            value: "$45,000",
            lastContact: "1 day ago",
            trend: "up",
            change: "+8%",
          },
          {
            id: "3",
            name: "Mike Wilson",
            company: "Marketing Inc",
            email: "mike@marketing.com",
            phone: "+1 (555) 456-7890",
            status: "proposal",
            value: "$32,000",
            lastContact: "3 days ago",
            trend: "down",
            change: "-3%",
          },
        ] as LeadData[];

      case "sales-this-month":
        return [
          {
            id: "1",
            product: "Product A",
            quantity: 150,
            amount: "$45,000",
            date: "2024-01-15",
            status: "completed",
            trend: "up",
            change: "+15%",
          },
          {
            id: "2",
            product: "Product B",
            quantity: 89,
            amount: "$32,000",
            date: "2024-01-14",
            status: "pending",
            trend: "down",
            change: "-5%",
          },
          {
            id: "3",
            product: "Product C",
            quantity: 200,
            amount: "$67,000",
            date: "2024-01-13",
            status: "completed",
            trend: "up",
            change: "+22%",
          },
        ] as SalesData[];

      case "open-work-orders":
        return [
          {
            id: "1",
            orderNumber: "WO-001",
            customer: "Tech Corp",
            product: "Custom Widget",
            quantity: 100,
            status: "open",
            dueDate: "2024-01-20",
            priority: "high",
          },
          {
            id: "2",
            orderNumber: "WO-002",
            customer: "Design Studio",
            product: "Premium Package",
            quantity: 50,
            status: "in-progress",
            dueDate: "2024-01-18",
            priority: "medium",
          },
          {
            id: "3",
            orderNumber: "WO-003",
            customer: "Marketing Inc",
            product: "Standard Kit",
            quantity: 200,
            status: "open",
            dueDate: "2024-01-25",
            priority: "low",
          },
        ] as WorkOrderData[];

      case "stock-value":
        return [
          {
            id: "1",
            item: "Steel Rods",
            type: "raw-material",
            quantity: 500,
            unit: "kg",
            value: "$12,500",
            location: "Warehouse A",
            lastUpdated: "2 hours ago",
          },
          {
            id: "2",
            item: "Finished Product X",
            type: "finished-goods",
            quantity: 150,
            unit: "units",
            value: "$45,000",
            location: "Warehouse B",
            lastUpdated: "1 day ago",
          },
          {
            id: "3",
            item: "Aluminum Sheets",
            type: "raw-material",
            quantity: 300,
            unit: "sheets",
            value: "$8,900",
            location: "Warehouse A",
            lastUpdated: "3 hours ago",
          },
        ] as StockData[];

      case "outstanding-receivables":
        return [
          {
            id: "1",
            customer: "Tech Corp",
            invoiceNumber: "INV-001",
            amount: "$25,000",
            dueDate: "2024-01-10",
            status: "overdue",
            daysOverdue: 5,
          },
          {
            id: "2",
            customer: "Design Studio",
            invoiceNumber: "INV-002",
            amount: "$15,000",
            dueDate: "2024-01-20",
            status: "due-soon",
            daysOverdue: 0,
          },
          {
            id: "3",
            customer: "Marketing Inc",
            invoiceNumber: "INV-003",
            amount: "$32,000",
            dueDate: "2024-01-25",
            status: "current",
            daysOverdue: 0,
          },
        ] as ReceivableData[];

      case "on-time-delivery":
        return [
          {
            id: "1",
            orderNumber: "ORD-001",
            customer: "Tech Corp",
            product: "Product A",
            scheduledDate: "2024-01-15",
            actualDate: "2024-01-15",
            status: "on-time",
            delayDays: 0,
          },
          {
            id: "2",
            orderNumber: "ORD-002",
            customer: "Design Studio",
            product: "Product B",
            scheduledDate: "2024-01-12",
            actualDate: "2024-01-14",
            status: "delayed",
            delayDays: 2,
          },
          {
            id: "3",
            orderNumber: "ORD-003",
            customer: "Marketing Inc",
            product: "Product C",
            scheduledDate: "2024-01-18",
            actualDate: "2024-01-17",
            status: "early",
            delayDays: -1,
          },
        ] as DeliveryData[];

      case "production-utilization":
        return [
          {
            id: "1",
            machine: "Machine A",
            product: "Product X",
            plannedHours: 160,
            actualHours: 152,
            efficiency: 95,
            status: "running",
            utilization: 95,
          },
          {
            id: "2",
            machine: "Machine B",
            product: "Product Y",
            plannedHours: 160,
            actualHours: 140,
            efficiency: 87.5,
            status: "idle",
            utilization: 87.5,
          },
          {
            id: "3",
            machine: "Machine C",
            product: "Product Z",
            plannedHours: 160,
            actualHours: 0,
            efficiency: 0,
            status: "maintenance",
            utilization: 0,
          },
        ] as ProductionData[];

      case "profit-margin":
        return [
          {
            id: "1",
            product: "Product A",
            revenue: "$50,000",
            cost: "$30,000",
            profit: "$20,000",
            margin: 40,
            period: "Q1 2024",
            trend: "up",
            change: "+5%",
          },
          {
            id: "2",
            product: "Product B",
            revenue: "$35,000",
            cost: "$25,000",
            profit: "$10,000",
            margin: 28.6,
            period: "Q1 2024",
            trend: "down",
            change: "-2%",
          },
          {
            id: "3",
            product: "Product C",
            revenue: "$60,000",
            cost: "$35,000",
            profit: "$25,000",
            margin: 41.7,
            period: "Q1 2024",
            trend: "up",
            change: "+8%",
          },
        ] as ProfitData[];

      default:
        return [];
    }
  };

  const tableData = generateTableData(section);

  // Dynamic table configuration
  const getTableConfig = (section: string) => {
    switch (section) {
      case "new-leads-week":
        return {
          headers: ["Lead", "Company", "Contact", "Status", "Value", "Last Contact", "Actions"],
          renderRow: (data: any) => (
            <>
              <TableCell className="py-4 px-6">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={`/placeholder.jpg?height=40&width=40&query=${data.name} avatar`} />
                    <AvatarFallback className="bg-gray-100 text-gray-600">
                      {data.name.split(" ").map((n: string) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium text-gray-900">{data.name}</div>
                    <div className="text-sm text-gray-500">ID: {data.id}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="font-medium text-gray-900">{data.company}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="space-y-1">
                  <div className="text-sm text-gray-900">{data.email}</div>
                  <div className="text-sm text-gray-500">{data.phone}</div>
                </div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <Badge className={`${getStatusColor(data.status)} border font-medium`}>
                  {data.status}
                </Badge>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="font-semibold text-gray-900">{data.value}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-600">{data.lastContact}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="flex items-center justify-center space-x-2">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Eye className="h-4 w-4 text-gray-500" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Edit className="h-4 w-4 text-gray-500" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4 text-gray-500" />
                  </Button>
                </div>
              </TableCell>
            </>
          )
        };

      case "sales-this-month":
        return {
          headers: ["Product", "Quantity", "Amount", "Date", "Status", "Trend", "Actions"],
          renderRow: (data: any) => (
            <>
              <TableCell className="py-4 px-6">
                <div className="font-medium text-gray-900">{data.product}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="font-medium text-gray-900">{data.quantity}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="font-semibold text-gray-900">{data.amount}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-600">{data.date}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <Badge className={`${getStatusColor(data.status)} border font-medium`}>
                  {data.status}
                </Badge>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="flex items-center">
                  {data.trend === "up" ? (
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className="text-sm text-gray-600">{data.change}</span>
                </div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="flex items-center justify-center space-x-2">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Eye className="h-4 w-4 text-gray-500" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Edit className="h-4 w-4 text-gray-500" />
                  </Button>
                </div>
              </TableCell>
            </>
          )
        };

      case "open-work-orders":
        return {
          headers: ["Order #", "Customer", "Product", "Quantity", "Status", "Due Date", "Priority", "Actions"],
          renderRow: (data: any) => (
            <>
              <TableCell className="py-4 px-6">
                <div className="font-medium text-gray-900">{data.orderNumber}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="font-medium text-gray-900">{data.customer}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-900">{data.product}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="font-medium text-gray-900">{data.quantity}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <Badge className={`${getStatusColor(data.status)} border font-medium`}>
                  {data.status}
                </Badge>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-600">{data.dueDate}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <Badge className={`${getPriorityColor(data.priority)} border font-medium`}>
                  {data.priority}
                </Badge>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="flex items-center justify-center space-x-2">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Eye className="h-4 w-4 text-gray-500" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Edit className="h-4 w-4 text-gray-500" />
                  </Button>
                </div>
              </TableCell>
            </>
          )
        };

      case "stock-value":
        return {
          headers: ["Item", "Type", "Quantity", "Unit", "Value", "Location", "Last Updated", "Actions"],
          renderRow: (data: any) => (
            <>
              <TableCell className="py-4 px-6">
                <div className="flex items-center space-x-2">
                  <Package className="h-4 w-4 text-gray-500" />
                  <div className="font-medium text-gray-900">{data.item}</div>
                </div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <Badge className={`${getTypeColor(data.type)} border font-medium`}>
                  {data.type.replace("-", " ")}
                </Badge>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="font-medium text-gray-900">{data.quantity}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-600">{data.unit}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="font-semibold text-gray-900">{data.value}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-600">{data.location}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-600">{data.lastUpdated}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="flex items-center justify-center space-x-2">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Eye className="h-4 w-4 text-gray-500" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Edit className="h-4 w-4 text-gray-500" />
                  </Button>
                </div>
              </TableCell>
            </>
          )
        };

      case "outstanding-receivables":
        return {
          headers: ["Customer", "Invoice #", "Amount", "Due Date", "Status", "Days Overdue", "Actions"],
          renderRow: (data: any) => (
            <>
              <TableCell className="py-4 px-6">
                <div className="font-medium text-gray-900">{data.customer}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-600">{data.invoiceNumber}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="font-semibold text-gray-900">{data.amount}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-600">{data.dueDate}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <Badge className={`${getReceivableStatusColor(data.status)} border font-medium`}>
                  {data.status.replace("-", " ")}
                </Badge>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className={`text-sm font-medium ${data.daysOverdue > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                  {data.daysOverdue > 0 ? `${data.daysOverdue} days` : 'On time'}
                </div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="flex items-center justify-center space-x-2">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Eye className="h-4 w-4 text-gray-500" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <DollarSign className="h-4 w-4 text-gray-500" />
                  </Button>
                </div>
              </TableCell>
            </>
          )
        };

      case "on-time-delivery":
        return {
          headers: ["Order #", "Customer", "Product", "Scheduled", "Actual", "Status", "Delay", "Actions"],
          renderRow: (data: any) => (
            <>
              <TableCell className="py-4 px-6">
                <div className="font-medium text-gray-900">{data.orderNumber}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="font-medium text-gray-900">{data.customer}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-900">{data.product}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-600">{data.scheduledDate}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-600">{data.actualDate}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <Badge className={`${getDeliveryStatusColor(data.status)} border font-medium`}>
                  {data.status.replace("-", " ")}
                </Badge>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className={`text-sm font-medium ${data.delayDays > 0 ? 'text-red-600' : data.delayDays < 0 ? 'text-green-600' : 'text-gray-600'}`}>
                  {data.delayDays > 0 ? `+${data.delayDays} days` : data.delayDays < 0 ? `${data.delayDays} days` : 'On time'}
                </div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="flex items-center justify-center space-x-2">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Truck className="h-4 w-4 text-gray-500" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Eye className="h-4 w-4 text-gray-500" />
                  </Button>
                </div>
              </TableCell>
            </>
          )
        };

      case "production-utilization":
        return {
          headers: ["Machine", "Product", "Planned Hrs", "Actual Hrs", "Efficiency", "Status", "Utilization", "Actions"],
          renderRow: (data: any) => (
            <>
              <TableCell className="py-4 px-6">
                <div className="flex items-center space-x-2">
                  <Factory className="h-4 w-4 text-gray-500" />
                  <div className="font-medium text-gray-900">{data.machine}</div>
                </div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-900">{data.product}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-600">{data.plannedHours}h</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-600">{data.actualHours}h</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="flex items-center">
                  <Percent className="h-4 w-4 text-gray-500 mr-1" />
                  <span className="text-sm font-medium text-gray-900">{data.efficiency}%</span>
                </div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <Badge className={`${getProductionStatusColor(data.status)} border font-medium`}>
                  {data.status.replace("-", " ")}
                </Badge>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="flex items-center">
                  <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                    <div 
                      className={`h-2 rounded-full ${data.utilization > 80 ? 'bg-green-500' : data.utilization > 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                      style={{ width: `${data.utilization}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600">{data.utilization}%</span>
                </div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="flex items-center justify-center space-x-2">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Eye className="h-4 w-4 text-gray-500" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Edit className="h-4 w-4 text-gray-500" />
                  </Button>
                </div>
              </TableCell>
            </>
          )
        };

      case "profit-margin":
        return {
          headers: ["Product", "Revenue", "Cost", "Profit", "Margin", "Period", "Trend", "Actions"],
          renderRow: (data: any) => (
            <>
              <TableCell className="py-4 px-6">
                <div className="font-medium text-gray-900">{data.product}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="font-semibold text-gray-900">{data.revenue}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-600">{data.cost}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="font-semibold text-green-600">{data.profit}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="flex items-center">
                  <Percent className="h-4 w-4 text-gray-500 mr-1" />
                  <span className="text-sm font-medium text-gray-900">{data.margin}%</span>
                </div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="text-sm text-gray-600">{data.period}</div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="flex items-center">
                  {data.trend === "up" ? (
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className="text-sm text-gray-600">{data.change}</span>
                </div>
              </TableCell>
              <TableCell className="py-4 px-6">
                <div className="flex items-center justify-center space-x-2">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Eye className="h-4 w-4 text-gray-500" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Edit className="h-4 w-4 text-gray-500" />
                  </Button>
                </div>
              </TableCell>
            </>
          )
        };

      default:
        return {
          headers: ["No Data"],
          renderRow: () => (
            <TableCell className="py-4 px-6 text-center text-gray-500">
              No data available for this section
            </TableCell>
          )
        };
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "contacted":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "qualified":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "proposal":
        return "bg-green-100 text-green-800 border-green-200";
      case "completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      case "open":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "in-progress":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "running":
        return "bg-green-100 text-green-800 border-green-200";
      case "idle":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "maintenance":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "raw-material":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "finished-goods":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getReceivableStatusColor = (status: string) => {
    switch (status) {
      case "overdue":
        return "bg-red-100 text-red-800 border-red-200";
      case "due-soon":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "current":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getDeliveryStatusColor = (status: string) => {
    switch (status) {
      case "on-time":
        return "bg-green-100 text-green-800 border-green-200";
      case "delayed":
        return "bg-red-100 text-red-800 border-red-200";
      case "early":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getProductionStatusColor = (status: string) => {
    switch (status) {
      case "running":
        return "bg-green-100 text-green-800 border-green-200";
      case "idle":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "maintenance":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const handleClose = () => {
    setSelectedSections(selectedSections.filter((s) => s !== section));
  };

    const handleResize = () => {
    setIsResizing(!isResizing);
  };

  const tableConfig = getTableConfig(section);

  return (
    <Card className={` bg-white border-gray-200 shadow-sm mb-3 ${isResizing ? "w-[100%]":"w-[49%]" }`}>
      <CardHeader>
        <div  className="flex items-center justify-between px-2 gap-2">
          <CardTitle className="text-xl font-semibold text-gray-900">
            {section.toUpperCase().replace(/-/g, " ")}
          </CardTitle>
          <div>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-600 w-min "
              onClick={handleClose}
            >
              <X />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-600 w-min "
              onClick={handleResize}
            >
              <ChevronsLeftRight />
            </Button>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              className="border-0 hover:bg-custom-primary hover:text-white"
            >
              Export
            </Button>
            <Button variant="outline" size="sm" className="border-0">
              Filter
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table className="w-full">
            <TableHeader className="bg-gray-50">
              <TableRow className="border-b border-gray-200 hover:bg-gray-50">
                {tableConfig.headers.map((header, index) => (
                  <TableHead 
                    key={index}
                    className={`font-semibold text-gray-900 py-4 px-6 ${
                      index === tableConfig.headers.length - 1 ? 'text-center' : ''
                    }`}
                  >
                    {header}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {tableData.length > 0 ? (
                tableData.map((data) => (
                  <TableRow
                    key={data.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    {tableConfig.renderRow(data)}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell 
                    colSpan={tableConfig.headers.length}
                    className="py-8 px-6 text-center text-gray-500"
                  >
                    No data available for this section
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default TableWrapper;
