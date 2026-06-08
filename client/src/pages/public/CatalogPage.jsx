import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import CarFilter from "../../components/car/CarFilter";
import CarGrid from "../../components/car/CarGrid";
import { useCars } from "../../hooks/useCars";
import Loader from "../../components/common/Loader";
import Select from "../../components/common/Select";

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState("recent");

  // При первом рендере читаем параметры из URL
  useEffect(() => {
    const params = {
      country: searchParams.get("country") || "",
      brand: searchParams.get("brand") || "",
      region: searchParams.get("region") || "",
    };
    setFilters(params);
  }, [searchParams]);

  const { cars, loading, error } = useCars(filters);

  const sortedCars = useMemo(() => {
    const sorted = [...cars];
    if (sort === "price_asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price_desc") sorted.sort((a, b) => b.price - a.price);
    return sorted;
  }, [cars, sort]);

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
    // обновляем URL (только те параметры, которые не пусты)
    const params = {};
    if (newFilters.country) params.country = newFilters.country;
    if (newFilters.brand) params.brand = newFilters.brand;
    if (newFilters.region) params.region = newFilters.region;
    setSearchParams(params);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
      <h1 className="text-3xl font-bold mb-8">Каталог автомобилей</h1>
      <CarFilter onFilter={handleFilter} />
      <div className="flex justify-end my-6">
        <Select
          options={[
            { value: "recent", label: "Сначала недавние" },
            { value: "price_asc", label: "Цена ↑" },
            { value: "price_desc", label: "Цена ↓" },
          ]}
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        />
      </div>
      {loading && <Loader />}
      {error && <p className="text-red-400">{error}</p>}
      {!loading && !error && <CarGrid cars={sortedCars} />}
    </div>
  );
}
