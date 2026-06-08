import CarSearch from "../car/CarSearch";
import { useNavigate } from "react-router-dom";

export default function HeroSearch() {
  const navigate = useNavigate();

  const handleSearch = (query) => {
    navigate(`/catalog?search=${encodeURIComponent(query)}`);
  };

  return (
    <section className="relative py-20 px-4 text-center bg-gradient-to-b from-surface to-black">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-white">
        100 последних покупок клиентов
      </h1>
      <p className="text-white/60 mb-8 max-w-lg mx-auto">
        Подберите автомобиль своей мечты с помощью наших фильтров или посмотрите
        реальные покупки
      </p>
      <CarSearch onSearch={handleSearch} />
    </section>
  );
}
