import { Car } from "lucide-react";

export default function EmptyState({ message = "Ничего не найдено" }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-white/40">
      <Car size={48} />
      <p className="mt-4 text-lg">{message}</p>
    </div>
  );
}
