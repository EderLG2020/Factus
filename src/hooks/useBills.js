// src/hooks/useBills.js
import { useState, useEffect } from "react";
import { getBills } from "@/api/factureApi";
import useDebounce from "./useDebounce";

export default function useBills(initialFilters = {}, perPage = 10) {
  const [bills, setBills] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState(initialFilters);

  // Debounce de filtros
  const debouncedFilters = useDebounce(filters, 500);

  const fetchBills = async (pageNumber = 1, customFilters = filters) => {
    try {
      setLoading(true);
      const params = { page: pageNumber, per_page: perPage };

      Object.entries(customFilters).forEach(([key, value]) => {
        if (value) params[`filter[${key}]`] = value;
      });

      const data = await getBills(params);
      setBills(data.data);
      setPagination(data.pagination);
    } catch (error) {
      console.error("Error cargando facturas:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBills(page);
  }, [page]);

  useEffect(() => {
    setPage(1);
    fetchBills(1, debouncedFilters);
  }, [debouncedFilters]);

  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return {
    bills,
    pagination,
    loading,
    page,
    setPage,
    filters,
    handleFilterChange,
  };
}
