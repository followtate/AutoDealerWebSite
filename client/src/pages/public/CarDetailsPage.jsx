import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { carsApi } from "../../api/carsApi";
import { formatPrice } from "../../utils/formatPrice";
import CarBadge from "../../components/car/CarBadge";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import toast from "react-hot-toast";

export default function CarDetailsPage() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carsApi
      .getById(id)
      .then((res) => {
        setCar(res.data.data);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Не удалось загрузить данные");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Loader size="lg" />;
  if (!car) return <p className="text-center mt-10">Автомобиль не найден</p>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="relative">
          <img
            src={car.image_url || "/images/placeholder-car.jpg"}
            alt={`${car.brand} ${car.model}`}
            className="w-full rounded-xl object-cover"
          />
          <CarBadge condition={car.condition} country={car.country} />
        </div>
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">
            {car.brand} {car.model}, {car.year}
          </h1>
          <p className="text-4xl font-bold text-accent">
            {formatPrice(car.price)}
          </p>
          <div className="glass rounded-lg p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-white/60">Мощность</span>
              <span>{car.power_hp} л.с.</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">Коробка</span>
              <span>{car.transmission}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">Состояние</span>
              <span>{car.condition}</span>
            </div>
            {car.mileage_km > 0 && (
              <div className="flex justify-between">
                <span className="text-white/60">Пробег</span>
                <span>{car.mileage_km} км</span>
              </div>
            )}
            {car.features && (
              <div className="flex justify-between">
                <span className="text-white/60">Особенности</span>
                <span>{car.features}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-white/60">Магазин</span>
              <span>{car.dealership_name || "—"}</span>
            </div>
          </div>
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={() => toast("Заявка отправлена!")}
          >
            Оставить заявку
          </Button>
        </div>
      </div>
    </div>
  );
}
