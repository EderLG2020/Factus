// src/hooks/useCreditNotes.js
import { useState, useEffect } from "react";
import { getCreditNotes } from "@/api/noteCreditApi"; // API que devuelve /v1/credit-notes

export default function useCreditNotes(initialFilters = {}) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState(initialFilters);

  // Manejo de filtros
  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
    setPage(1); // Resetear a la primera página cuando cambia un filtro
  };

  // Fetch de notas de crédito
  useEffect(() => {
    const fetchNotes = async () => {
      setLoading(true);
      try {
        // Construir query params desde filtros
        const queryParams = new URLSearchParams({ page, ...filters });
        const res = await getCreditNotes(queryParams.toString());
        setNotes(res.data); // Array de notas
        setPagination(res.pagination);
      } catch (err) {
        console.error("Error al obtener notas de crédito:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, [page, filters]);

  return {
    notes,
    loading,
    pagination,
    page,
    setPage,
    filters,
    handleFilterChange,
  };
}
