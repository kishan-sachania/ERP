import React, { useState, useEffect } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Check, Square } from "lucide-react";

interface CheckboxWrapperProps {
  items: Array<{ id: string | number; [key: string]: any }>;
  onSelectionChange: (selectedIds: (string | number)[], selectedCount: number) => void;
  className?: string;
  showSelectAll?: boolean;
  selectAllLabel?: string;
  itemLabel?: (item: any) => string;
  itemKey?: string; // key to use for display if itemLabel is not provided
}

export function CheckboxWrapper({
  items,
  onSelectionChange,
  className = "",
  showSelectAll = true,
  selectAllLabel = "Select All",
  itemLabel,
  itemKey = "name",
}: CheckboxWrapperProps) {
  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([]);
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [isIndeterminate, setIsIndeterminate] = useState(false);

  // Update parent component when selection changes
  useEffect(() => {
    onSelectionChange(selectedIds, selectedIds.length);
  }, [selectedIds, onSelectionChange]);

  // Update select all state when individual selections change
  useEffect(() => {
    const totalItems = items.length;
    const selectedCount = selectedIds.length;
    
    setIsAllSelected(selectedCount === totalItems && totalItems > 0);
    setIsIndeterminate(selectedCount > 0 && selectedCount < totalItems);
  }, [selectedIds, items.length]);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const allIds = items.map(item => item.id);
      setSelectedIds(allIds);
    } else {
      setSelectedIds([]);
    }
  };

  const handleItemSelect = (itemId: string | number, checked: boolean) => {
    if (checked) {
      setSelectedIds(prev => [...prev, itemId]);
    } else {
      setSelectedIds(prev => prev.filter(id => id !== itemId));
    }
  };

  const getItemDisplayText = (item: any) => {
    if (itemLabel) {
      return itemLabel(item);
    }
    return item[itemKey] || item.id || "Unknown";
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {/* Select All Section */}
      {showSelectAll && items.length > 0 && (
        <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-md border">
          <Checkbox
            id="select-all"
            checked={isAllSelected}
            onCheckedChange={handleSelectAll}
            className="data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground"
          />
          <label
            htmlFor="select-all"
            className="text-sm font-medium cursor-pointer flex items-center space-x-2"
          >
            {isIndeterminate ? (
              <Square className="h-4 w-4 text-primary" />
            ) : isAllSelected ? (
              <Check className="h-4 w-4 text-primary" />
            ) : (
              <Square className="h-4 w-4" />
            )}
            <span>{selectAllLabel}</span>
            <span className="text-gray-500">
              ({selectedIds.length}/{items.length})
            </span>
          </label>
        </div>
      )}

      {/* Individual Items */}
      <div className="space-y-1 max-h-60 overflow-y-auto">
        {items.map((item) => {
          const isSelected = selectedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded-md transition-colors"
            >
              <Checkbox
                id={`item-${item.id}`}
                checked={isSelected}
                onCheckedChange={(checked) => handleItemSelect(item.id, checked as boolean)}
              />
              <label
                htmlFor={`item-${item.id}`}
                className="text-sm cursor-pointer flex-1"
              >
                {getItemDisplayText(item)}
              </label>
            </div>
          );
        })}
      </div>

      {/* Selection Summary */}
      {selectedIds.length > 0 && (
        <div className="p-2 bg-blue-50 border border-blue-200 rounded-md">
          <p className="text-sm text-blue-800">
            <strong>{selectedIds.length}</strong> item{selectedIds.length !== 1 ? 's' : ''} selected
          </p>
        </div>
      )}
    </div>
  );
}

// Hook for easier usage
export function useCheckboxSelection<T extends { id: string | number }>(
  items: T[],
  initialSelection: (string | number)[] = []
) {
  const [selectedIds, setSelectedIds] = useState<(string | number)[]>(initialSelection);
  const [selectedCount, setSelectedCount] = useState(0);

  const handleSelectionChange = (ids: (string | number)[], count: number) => {
    setSelectedIds(ids);
    setSelectedCount(count);
  };

  const getSelectedItems = () => {
    return items.filter(item => selectedIds.includes(item.id));
  };

  const clearSelection = () => {
    setSelectedIds([]);
    setSelectedCount(0);
  };

  const selectAll = () => {
    const allIds = items.map(item => item.id);
    setSelectedIds(allIds);
    setSelectedCount(allIds.length);
  };

  return {
    selectedIds,
    selectedCount,
    selectedItems: getSelectedItems(),
    handleSelectionChange,
    clearSelection,
    selectAll,
  };
}
