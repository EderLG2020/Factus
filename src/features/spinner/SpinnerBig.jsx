// src/components/Spinner.jsx
export default function SpinnerBig({ size = "w-8 h-8", color = "border-white" }) {
  return (
    <div
      className={`animate-spin rounded-full border-4 ${size} ${color} border-t-transparent`}
    ></div>
  );
}
