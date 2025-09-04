import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import { Pagination } from "@/components/ui/pagination";
import {
  MoreHorizontal,
  Edit,
  Eye,
  TrendingUp,
  TrendingDown,
  Package,
  DollarSign,
  Factory,
  Truck,
  Percent,
  Calendar,
  User,
  Building,
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Filter,
} from "lucide-react";

interface DynamicTableProps {
  data: any[];
  className?: string;
  enableSelection?: boolean;
  onSelectionChange?: (
    selectedIds: (string | number)[],
    selectedCount: number
  ) => void;
  selectedIds?: (string | number)[];
  // Pagination props
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  visiblePages?: number[];
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
  loading?: boolean;
}

// Helper function to get appropriate icon based on field name or value
const getFieldIcon = (fieldName: string, value: any) => {
  const field = fieldName.toLowerCase();
  const val = value?.toString().toLowerCase() || "";

  // Status-based icons
  if (field.includes("status")) {
    if (
      val.includes("completed") ||
      val.includes("success") ||
      val.includes("active") ||
      val.includes("running")
    ) {
      return <CheckCircle className="h-4 w-4 text-green-500" />;
    }
    if (
      val.includes("pending") ||
      val.includes("waiting") ||
      val.includes("idle")
    ) {
      return <Clock className="h-4 w-4 text-yellow-500" />;
    }
    if (
      val.includes("stop") ||
      val.includes("failed") ||
      val.includes("cancelled") ||
      val.includes("maintenance")
    ) {
      return <XCircle className="h-4 w-4 text-red-500" />;
    }
    return <AlertCircle className="h-4 w-4 text-gray-500" />;
  }

  // Field-based icons
  if (
    field.includes("name") ||
    field.includes("customer") ||
    field.includes("user")
  ) {
    return <User className="h-4 w-4 text-blue-500" />;
  }
  if (field.includes("company") || field.includes("organization")) {
    return <Building className="h-4 w-4 text-purple-500" />;
  }
  if (field.includes("email")) {
    return <Mail className="h-4 w-4 text-blue-500" />;
  }
  if (field.includes("phone") || field.includes("mobile")) {
    return <Phone className="h-4 w-4 text-green-500" />;
  }
  if (field.includes("address") || field.includes("location")) {
    return <MapPin className="h-4 w-4 text-red-500" />;
  }
  if (field.includes("date") || field.includes("time")) {
    return <Calendar className="h-4 w-4 text-orange-500" />;
  }
  if (
    field.includes("amount") ||
    field.includes("price") ||
    field.includes("cost") ||
    field.includes("revenue") ||
    field.includes("profit")
  ) {
    return <DollarSign className="h-4 w-4 text-green-500" />;
  }
  if (
    field.includes("quantity") ||
    field.includes("stock") ||
    field.includes("inventory")
  ) {
    return <Package className="h-4 w-4 text-blue-500" />;
  }
  if (
    field.includes("machine") ||
    field.includes("production") ||
    field.includes("factory")
  ) {
    return <Factory className="h-4 w-4 text-gray-500" />;
  }
  if (
    field.includes("delivery") ||
    field.includes("shipping") ||
    field.includes("transport")
  ) {
    return <Truck className="h-4 w-4 text-orange-500" />;
  }
  if (
    field.includes("percentage") ||
    field.includes("margin") ||
    field.includes("efficiency") ||
    field.includes("utilization")
  ) {
    return <Percent className="h-4 w-4 text-purple-500" />;
  }

  return null;
};

// Helper function to get status color
const getStatusColor = (value: any) => {
  const val = value?.toString().toLowerCase() || "";

  if (
    val.includes("completed") ||
    val.includes("success") ||
    val.includes("active") ||
    val.includes("running") ||
    val.includes("on-time") ||
    val.includes("current")
  ) {
    return "bg-green-100 text-green-800 border-green-200";
  }
  if (
    val.includes("pending") ||
    val.includes("waiting") ||
    val.includes("idle") ||
    val.includes("due-soon") ||
    val.includes("in-progress")
  ) {
    return "bg-yellow-100 text-yellow-800 border-yellow-200";
  }
  if (
    val.includes("stop") ||
    val.includes("failed") ||
    val.includes("cancelled") ||
    val.includes("maintenance") ||
    val.includes("overdue") ||
    val.includes("delayed")
  ) {
    return "bg-red-100 text-red-800 border-red-200";
  }
  if (val.includes("new") || val.includes("open")) {
    return "bg-blue-100 text-blue-800 border-blue-200";
  }
  if (val.includes("qualified") || val.includes("proposal")) {
    return "bg-purple-100 text-purple-800 border-purple-200";
  }
  if (val.includes("contacted")) {
    return "bg-yellow-100 text-yellow-800 border-yellow-200";
  }
  if (val.includes("high")) {
    return "bg-red-100 text-red-800 border-red-200";
  }
  if (val.includes("medium")) {
    return "bg-yellow-100 text-yellow-800 border-yellow-200";
  }
  if (val.includes("low")) {
    return "bg-green-100 text-green-800 border-green-200";
  }
  if (val.includes("raw-material")) {
    return "bg-orange-100 text-orange-800 border-orange-200";
  }
  if (val.includes("finished-goods")) {
    return "bg-green-100 text-green-800 border-green-200";
  }
  if (val.includes("early")) {
    return "bg-blue-100 text-blue-800 border-blue-200";
  }

  return "bg-gray-100 text-gray-800 border-gray-200";
};

// Helper function to format values
const formatValue = (value: any, fieldName: string) => {
  if (value === null || value === undefined) return "-";

  const field = fieldName.toLowerCase();
  const val = value.toString();

  // Format currency
  if (
    field.includes("amount") ||
    field.includes("price") ||
    field.includes("cost") ||
    field.includes("revenue") ||
    field.includes("profit") ||
    field.includes("value")
  ) {
    if (val.startsWith("$")) return val;
    return `$${val}`;
  }

  // Format percentages
  if (
    field.includes("peorcentage") ||
    field.includes("margin") ||
    field.includes("efficiency") ||
    field.includes("utilization")
  ) {
    if (val.includes("%")) return val;
    return `${val}%`;
  }

  // Format dates
  if (field.includes("date") || field.includes("time")) {
    return val;
  }

  // Format phone numbers
  if (field.includes("phone") || field.includes("mobile")) {
    return val;
  }

  return val;
};

// Helper function to detect if a field should be rendered as a badge
const shouldRenderAsBadge = (fieldName: string, value: any) => {
  const field = fieldName.toLowerCase();
  const val = value?.toString().toLowerCase() || "";

  return (
    field.includes("status") ||
    field.includes("priority") ||
    field.includes("type") ||
    val.includes("completed") ||
    val.includes("pending") ||
    val.includes("active") ||
    val.includes("stop") ||
    val.includes("high") ||
    val.includes("medium") ||
    val.includes("low") ||
    val.includes("new") ||
    val.includes("qualified") ||
    val.includes("proposal") ||
    val.includes("overdue") ||
    val.includes("due-soon") ||
    val.includes("current") ||
    val.includes("on-time") ||
    val.includes("delayed") ||
    val.includes("early") ||
    val.includes("running") ||
    val.includes("idle") ||
    val.includes("maintenance") ||
    val.includes("stop") ||
    val.includes("raw-material") ||
    val.includes("finished-goods")
  );
};

// Helper function to detect if a field should show a progress bar
const shouldShowProgressBar = (fieldName: string, value: any) => {
  const field = fieldName.toLowerCase();
  const val = value?.toString() || "";

  return (
    (field.includes("percentage") ||
      field.includes("efficiency") ||
      field.includes("utilization")) &&
    !isNaN(parseFloat(val)) &&
    parseFloat(val) >= 0 &&
    parseFloat(val) <= 100
  );
};

// Helper function to detect if a field should show trend
const shouldShowTrend = (fieldName: string, value: any) => {
  const field = fieldName.toLowerCase();
  const val = value?.toString() || "";

  return (
    field.includes("trend") ||
    field.includes("change") ||
    ((val.includes("+") || val.includes("-")) && val.includes("%"))
  );
};

export function DynamicTable({
  data,
  className = "",
  enableSelection = false,
  onSelectionChange,
  selectedIds = [],
  currentPage,
  totalPages,
  onPageChange,
  visiblePages,
  hasNextPage,
  hasPreviousPage,
  loading = false,
}: DynamicTableProps) {
  if (!data || data.length === 0) {
    return (
      <Card
        className={` bg-white border-gray-200 shadow-sm mb-3 w-full ${className}`}
      >
        <CardContent>
          <div className="text-center py-8 text-gray-500">
            No data available
          </div>
        </CardContent>
      </Card>
    );
  }

  // Selection state management
  const isAllSelected = selectedIds.length === data.length && data.length > 0;

  const handleSelectAll = (checked: boolean) => {
    if (!onSelectionChange) return;

    if (checked) {
      const allIds = data
        .map((item) => item.id)
        .filter((id) => id !== undefined);
      onSelectionChange(allIds, allIds.length);
    } else {
      onSelectionChange([], 0);
    }
  };

  const handleRowSelect = (itemId: string | number, checked: boolean) => {
    if (!onSelectionChange) return;

    if (checked) {
      const newSelectedIds = [...selectedIds, itemId];
      onSelectionChange(newSelectedIds, newSelectedIds.length);
    } else {
      const newSelectedIds = selectedIds.filter((id) => id !== itemId);
      onSelectionChange(newSelectedIds, newSelectedIds.length);
    }
  };

  // Get all unique keys from the data
  const allKeys = Array.from(
    new Set(data.flatMap((item) => Object.keys(item)))
  );

  // Filter out common action/control fields
  const displayKeys = allKeys.filter(
    (key) =>
      !key.toLowerCase().includes("id") &&
      !key.toLowerCase().includes("actions") &&
      !key.toLowerCase().includes("_id")
  );

  // Add Actions column if not present
  const hasActions = allKeys.some((key) =>
    key.toLowerCase().includes("actions")
  );
  const finalKeys = hasActions ? displayKeys : [...displayKeys, "Actions"];

  return (
    <Card
      className={` bg-white border-gray-200 shadow-sm mb-3 w-full ${className}`}
    >
      <CardHeader>
        <div className="flex items-center justify-between px-2 gap-2"></div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {enableSelection && selectedIds.length > 0 && (
              <span className="text-sm text-gray-600">
                {selectedIds.length} item{selectedIds.length !== 1 ? "s" : ""}{" "}
                selected
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              className="border-0 hover:bg-custom-primary hover:text-white"
            >
              Export
            </Button>
            <Button variant="outline" size="sm" className="border-0">
              <Filter />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table className="w-full">
            <TableHeader className="bg-gray-50">
              <TableRow className="border-b border-gray-200 hover:bg-gray-50">
                {enableSelection && (
                  <TableHead className="font-semibold text-gray-900 py-4 px-6 w-12">
                    <Checkbox
                      checked={isAllSelected}
                      onCheckedChange={handleSelectAll}
                      className="data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground"
                    />
                  </TableHead>
                )}
                {finalKeys.map((key, index) => (
                  <TableHead
                    key={key}
                    className={`font-semibold text-gray-900 py-4 px-6 ${
                      index === finalKeys.length - 1 ? "text-center" : ""
                    }`}
                  >
                    {key
                      .replace(/([A-Z])/g, " $1")
                      .replace(/^./, (str) => str.toUpperCase())}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((item, rowIndex) => {
                const isRowSelected = selectedIds.includes(item.id);
                return (
                  <TableRow
                    key={item.id || rowIndex}
                    className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                      isRowSelected ? "bg-blue-50" : ""
                    }`}
                  >
                    {enableSelection && (
                      <TableCell className="py-4 px-6">
                        <Checkbox
                          checked={isRowSelected}
                          onCheckedChange={(checked) =>
                            handleRowSelect(item.id, checked as boolean)
                          }
                        />
                      </TableCell>
                    )}
                    {finalKeys.map((key) => {
                      const value = item[key];
                      const fieldName = key;
                      const formattedValue = formatValue(value, fieldName);

                      // Handle Actions column
                      if (key === "Actions") {
                        return (
                          <TableCell key={key} className="py-4 px-6">
                            <div className="flex items-center justify-center space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0"
                              >
                                <Eye className="h-4 w-4 text-gray-500" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0"
                              >
                                <Edit className="h-4 w-4 text-gray-500" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0"
                              >
                                <MoreHorizontal className="h-4 w-4 text-gray-500" />
                              </Button>
                            </div>
                          </TableCell>
                        );
                      }

                      // Handle name fields with avatar
                      if (
                        fieldName.toLowerCase().includes("name") &&
                        !fieldName.toLowerCase().includes("company")
                      ) {
                        return (
                          <TableCell key={key} className="py-4 px-6">
                            <div className="flex items-center space-x-3">
                              <Avatar className="h-10 w-10">
                                <AvatarImage
                                  src={`/placeholder.jpg?height=40&width=40&query=${value} avatar`}
                                />
                                <AvatarFallback className="bg-gray-100 text-gray-600">
                                  {value
                                    ?.toString()
                                    .split(" ")
                                    .map((n: string) => n[0])
                                    .join("") || "?"}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium text-gray-900">
                                  {formattedValue}
                                </div>
                                {item.id && (
                                  <div className="text-sm text-gray-500">
                                    ID: {item.id}
                                  </div>
                                )}
                              </div>
                            </div>
                          </TableCell>
                        );
                      }

                      // Handle progress bars
                      if (shouldShowProgressBar(fieldName, value)) {
                        const numValue = parseFloat(value?.toString() || "0");
                        return (
                          <TableCell key={key} className="py-4 px-6">
                            <div className="flex items-center">
                              <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                                <div
                                  className={`h-2 rounded-full ${
                                    numValue > 80
                                      ? "bg-green-500"
                                      : numValue > 60
                                      ? "bg-yellow-500"
                                      : "bg-red-500"
                                  }`}
                                  style={{ width: `${numValue}%` }}
                                ></div>
                              </div>
                              <span className="text-sm text-gray-600">
                                {formattedValue}
                              </span>
                            </div>
                          </TableCell>
                        );
                      }

                      // Handle trend indicators
                      if (shouldShowTrend(fieldName, value)) {
                        const isPositive = value?.toString().includes("+");
                        return (
                          <TableCell key={key} className="py-4 px-6">
                            <div className="flex items-center">
                              {isPositive ? (
                                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                              ) : (
                                <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                              )}
                              <span className="text-sm text-gray-600">
                                {formattedValue}
                              </span>
                            </div>
                          </TableCell>
                        );
                      }

                      // Handle badges
                      if (shouldRenderAsBadge(fieldName, value)) {
                        return (
                          <TableCell key={key} className="py-4 px-6">
                            <Badge
                              className={`${getStatusColor(
                                value
                              )} border font-medium`}
                            >
                              {formattedValue}
                            </Badge>
                          </TableCell>
                        );
                      }

                      // Handle contact information (email + phone)
                      if (
                        fieldName.toLowerCase().includes("contact") &&
                        typeof value === "object"
                      ) {
                        return (
                          <TableCell key={key} className="py-4 px-6">
                            <div className="space-y-1">
                              {value.email && (
                                <div className="text-sm text-gray-900 flex items-center">
                                  <Mail className="h-3 w-3 mr-1" />
                                  {value.email}
                                </div>
                              )}
                              {value.phone && (
                                <div className="text-sm text-gray-500 flex items-center">
                                  <Phone className="h-3 w-3 mr-1" />
                                  {value.phone}
                                </div>
                              )}
                            </div>
                          </TableCell>
                        );
                      }

                      // Default rendering
                      return (
                        <TableCell key={key} className="py-4 px-6">
                          <div className="flex items-center">
                            {getFieldIcon(fieldName, value)}
                            <span
                              className={`ml-2 ${
                                fieldName.toLowerCase().includes("amount") ||
                                fieldName.toLowerCase().includes("price")
                                  ? "font-semibold text-gray-900"
                                  : "text-gray-900"
                              }`}
                            >
                              {formattedValue}
                            </span>
                          </div>
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          {currentPage && totalPages && onPageChange && visiblePages && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={onPageChange}
              visiblePages={visiblePages}
              hasNextPage={hasNextPage || false}
              hasPreviousPage={hasPreviousPage || false}
              loading={loading}
            />
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default DynamicTable;
