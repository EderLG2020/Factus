import { useState, useEffect } from "react";
import { getNumberingRanges } from "@/api/factureApi";
import useDebounce from "./useDebounce";

export default function useNumberingRanges(initialFilters = {}, perPage = 10) {
  const [ranges, setRanges] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState(initialFilters);

  const debouncedFilters = useDebounce(filters, 500);

  const fetchRanges = async (pageNumber = 1, customFilters = filters) => {
    try {
      setLoading(true);
      const params = { page: pageNumber, per_page: perPage };
      Object.entries(customFilters).forEach(([key, value]) => {
        if (value) params[`filter[${key}]`] = value;
      });
      const data = await getNumberingRanges(params);
      setRanges(data.data);
      setPagination(data.pagination);
    } catch (error) {
      console.error("Error cargando rangos de numeración:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRanges(page);
  }, [page]);

  useEffect(() => {
    setPage(1);
    fetchRanges(1, debouncedFilters);
  }, [debouncedFilters]);

  const handleFilterChange = (e, name) => {
    setFilters((prev) => ({ ...prev, [name]: e.target.value }));
  };

  return {
    ranges,
    pagination,
    loading,
    page,
    setPage,
    filters,
    handleFilterChange,
    fetchRanges,
  };
}
