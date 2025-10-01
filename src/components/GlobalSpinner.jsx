// src/components/GlobalSpinner.jsx
import SpinnerBig from "@/features/spinner/SpinnerBig";
import { useSelector } from "react-redux";

export default function GlobalSpinner() {
  const isLoading = useSelector((state) => state.loading.isLoading);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-[9999]">
      <SpinnerBig size="w-12 h-12" color="border-white" />
    </div>
  );
}
