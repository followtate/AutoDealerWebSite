import { useEffect, useState } from "react";
import HeroSearch from "../../components/hero/HeroSearch";
import CarGrid from "../../components/car/CarGrid";
import { carsApi } from "../../api/carsApi";
import Loader from "../../components/common/Loader";

export default function HomePage() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carsApi
      .getAll({ _limit: 8 })
      .then((res) => setCars(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <HeroSearch />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <h2 className="text-2xl font-semibold mb-6">Последние покупки</h2>
        {loading ? <Loader /> : <CarGrid cars={cars} />}
      </div>
    </div>
  );
}
