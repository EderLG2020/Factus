// src/components/Spinner.jsx
export default function Spinner({ size = "md", color = "blue" }) {
  const sizes = {
    sm: "h-4 w-4 border-2",
    md: "h-8 w-8 border-4",
    lg: "h-12 w-12 border-4",
  };

  const colors = {
    blue: "border-blue-500",
    gray: "border-gray-500",
    green: "border-green-500",
    red: "border-red-500",
    white: "border-white",
  };

  return (
    <div
      className={`animate-spin rounded-full border-t-transparent ${sizes[size]} ${colors[color]}`}
    />
  );
}
