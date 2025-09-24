import { useSelector } from "react-redux";
import Spinner from "./Spinner";

export default function GlobalSpinner() {
  const { show, message } = useSelector((state) => state.loading);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex flex-col items-center justify-center z-50">
      <Spinner size="lg" color="white" />
      {message && <p className="text-white mt-4">{message}</p>}
    </div>
  );
}
