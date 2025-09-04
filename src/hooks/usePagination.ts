import { useState, useEffect, useCallback } from 'react';

interface PaginationState {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

interface UsePaginationOptions {
  initialPage?: number;
  itemsPerPage?: number;
  onPageChange?: (page: number) => void;
}

interface UsePaginationReturn {
  pagination: PaginationState;
  goToPage: (page: number) => void;
  goToNextPage: () => void;
  goToPreviousPage: () => void;
  goToFirstPage: () => void;
  goToLastPage: () => void;
  updatePagination: (data: Partial<PaginationState>) => void;
  resetPagination: () => void;
  getVisiblePages: () => number[];
}

export function usePagination(options: UsePaginationOptions = {}): UsePaginationReturn {
  const {
    initialPage = 1,
    itemsPerPage = 10,
    onPageChange
  } = options;

  const [pagination, setPagination] = useState<PaginationState>({
    currentPage: initialPage,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  const updatePagination = useCallback((data: Partial<PaginationState>) => {
    setPagination(prev => {
      const updated = { ...prev, ...data };
      
      // Calculate derived values
      updated.totalPages = Math.ceil(updated.totalItems / updated.itemsPerPage);
      updated.hasNextPage = updated.currentPage < updated.totalPages;
      updated.hasPreviousPage = updated.currentPage > 1;
      
      return updated;
    });
  }, []);

  const goToPage = useCallback((page: number) => {
    if (page >= 1 && page <= pagination.totalPages && page !== pagination.currentPage) {
      setPagination(prev => ({
        ...prev,
        currentPage: page,
        hasNextPage: page < prev.totalPages,
        hasPreviousPage: page > 1,
      }));
      
      onPageChange?.(page);
    }
  }, [pagination.totalPages, pagination.currentPage, onPageChange]);

  const goToNextPage = useCallback(() => {
    if (pagination.hasNextPage) {
      goToPage(pagination.currentPage + 1);
    }
  }, [pagination.hasNextPage, pagination.currentPage, goToPage]);

  const goToPreviousPage = useCallback(() => {
    if (pagination.hasPreviousPage) {
      goToPage(pagination.currentPage - 1);
    }
  }, [pagination.hasPreviousPage, pagination.currentPage, goToPage]);

  const goToFirstPage = useCallback(() => {
    goToPage(1);
  }, [goToPage]);

  const goToLastPage = useCallback(() => {
    goToPage(pagination.totalPages);
  }, [goToPage, pagination.totalPages]);

  const resetPagination = useCallback(() => {
    setPagination({
      currentPage: initialPage,
      totalPages: 1,
      totalItems: 0,
      itemsPerPage,
      hasNextPage: false,
      hasPreviousPage: false,
    });
  }, [initialPage, itemsPerPage]);

  const getVisiblePages = useCallback(() => {
    const { currentPage, totalPages } = pagination;
    const maxVisible = 3;
    
    if (totalPages <= maxVisible) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    
    const half = Math.floor(maxVisible / 2);
    let start = Math.max(1, currentPage - half);
    let end = Math.min(totalPages, start + maxVisible - 1);
    
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }
    
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [pagination]);

  return {
    pagination,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    goToFirstPage,
    goToLastPage,
    updatePagination,
    resetPagination,
    getVisiblePages,
  };
}
