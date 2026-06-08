export default function CarBadge({ condition, country }) {
  const label = country || (condition === "новая" ? "Новый" : "С пробегом");
  return (
    <span className="absolute top-3 left-3 bg-badge text-black text-xs font-semibold px-2 py-1 rounded-full shadow-md">
      {label}
    </span>
  );
}
