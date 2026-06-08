import { useState, useEffect } from "react";
import { carsApi } from "../api/carsApi";

export function useCars(filters = {}) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const fetchCars = async () => {
      setLoading(true);
      try {
        const res = await carsApi.getAll(filters);
        if (active) {
          setCars(res.data.data);
          setError(null);
        }
      } catch (err) {
        if (active) setError(err.response?.data?.message || "Ошибка загрузки");
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchCars();
    return () => {
      active = false;
    };
  }, [JSON.stringify(filters)]); // отслеживаем сериализованный объект фильтров

  return { cars, loading, error };
}
