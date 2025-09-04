import { useState, useEffect, useCallback } from 'react';
import { usePagination } from './usePagination';

interface ApiResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface UseApiPaginationOptions<T> {
  apiCall: (page: number, limit: number) => Promise<ApiResponse<T>>;
  initialPage?: number;
  itemsPerPage?: number;
  autoFetch?: boolean;
  dependencies?: any[];
}

interface UseApiPaginationReturn<T> {
  data: T[];
  loading: boolean;
  error: string | null;
  pagination: ReturnType<typeof usePagination>['pagination'];
  goToPage: (page: number) => void;
  goToNextPage: () => void;
  goToPreviousPage: () => void;
  goToFirstPage: () => void;
  goToLastPage: () => void;
  refresh: () => void;
  refetch: () => Promise<void>;
  getVisiblePages: () => number[];
}

export function useApiPagination<T>({
  apiCall,
  initialPage = 1,
  itemsPerPage = 10,
  autoFetch = true,
  dependencies = []
}: UseApiPaginationOptions<T>): UseApiPaginationReturn<T> {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    pagination,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    goToFirstPage,
    goToLastPage,
    updatePagination,
    getVisiblePages,
  } = usePagination({
    initialPage,
    itemsPerPage,
    onPageChange: (page) => {
      if (autoFetch) {
        fetchData(page);
      }
    }
  });

  const fetchData = useCallback(async (page: number = pagination.currentPage) => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiCall(page, pagination.itemsPerPage);
      
      setData(response.data);
      updatePagination({
        currentPage: response.page,
        totalItems: response.total,
        totalPages: response.totalPages,
        itemsPerPage: response.limit,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setData([]);
    } finally {
      setLoading(false);
    }
  }, [apiCall, pagination.currentPage, pagination.itemsPerPage, updatePagination]);

  const refresh = useCallback(() => {
    fetchData(pagination.currentPage);
  }, [fetchData, pagination.currentPage]);

  const refetch = useCallback(async () => {
    await fetchData(pagination.currentPage);
  }, [fetchData, pagination.currentPage]);

  // Auto-fetch on mount and when dependencies change
  useEffect(() => {
    if (autoFetch) {
      fetchData(initialPage);
    }
  }, [autoFetch, initialPage, ...dependencies]);

  return {
    data,
    loading,
    error,
    pagination,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    goToFirstPage,
    goToLastPage,
    refresh,
    refetch,
    getVisiblePages,
  };
}
