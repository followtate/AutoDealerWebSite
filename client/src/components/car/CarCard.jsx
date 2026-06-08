import { Link } from "react-router-dom";
import CarBadge from "./CarBadge";
import CarSpecs from "./CarSpecs";
import { formatPrice } from "../../utils/formatPrice";

export default function CarCard({ car }) {
  // Основное фото: image_url, если есть, иначе первое из images или placeholder
  const mainImage =
    car.image_url ||
    (car.images && car.images.length > 0 ? car.images[0].image_url : null) ||
    "/images/placeholder-car.jpg";

  return (
    <Link
      to={`/cars/${car.id}`}
      className="glass rounded-xl overflow-hidden group hover:ring-2 ring-accent transition-all duration-300"
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        <img
          src={mainImage}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <CarBadge
          condition={car.condition}
          country={car.country || car.brand}
        />
      </div>
      <div className="p-4 space-y-2">
        <div className="text-xl font-bold text-white">
          {formatPrice(car.price)}
        </div>
        <div className="text-white/90 font-medium">
          {car.brand} {car.model}, {car.year}
        </div>
        <div className="text-white/50 text-sm">
          {car.dealership_city || car.dealership_name || ""}
        </div>
        <CarSpecs
          mileage={car.mileage_km}
          powerHp={car.power_hp}
          transmission={car.transmission}
        />
      </div>
    </Link>
  );
}
