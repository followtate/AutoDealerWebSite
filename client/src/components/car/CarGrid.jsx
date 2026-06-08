import CarCard from "./CarCard";
import EmptyState from "../common/EmptyState";

export default function CarGrid({ cars }) {
  if (!cars || cars.length === 0) {
    return <EmptyState message="Нет автомобилей, соответствующих критериям" />;
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}
