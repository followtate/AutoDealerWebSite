import { useState } from "react";
import { carsApi } from "../../api/carsApi";
import { customersApi } from "../../api/customersApi";
import { statsApi } from "../../api/statsApi";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import toast from "react-hot-toast";
import Loader from "../../components/common/Loader";
import { formatPrice } from "../../utils/formatPrice";

export default function ReportsPage() {
  const [carParams, setCarParams] = useState({ brand: "", model: "" });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFindCustomersForCar = async () => {
    setLoading(true);
    try {
      const res = await carsApi.getAll({
        brand: carParams.brand,
        model: carParams.model,
        _limit: 1,
      });
      if (res.data.data.length === 0) {
        toast("Автомобиль не найден");
        setResult(null);
        return;
      }
      const car = res.data.data[0];
      const matchRes = await customersApi.matchCar(car.id);
      setResult({ type: "match", car, customers: matchRes.data.data });
    } catch (err) {
      toast.error(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const handleWantedModel = async () => {
    setLoading(true);
    try {
      const res = await customersApi.wantedModel(carParams.model);
      setResult({
        type: "wanted",
        model: carParams.model,
        customers: res.data.data,
      });
    } catch (err) {
      toast.error(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUnderMileage = async () => {
    setLoading(true);
    try {
      const res = await carsApi.getUnderMileage();
      setResult({ type: "underMileage", cars: res.data.data });
    } catch (err) {
      toast.error(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const handleNewCars = async () => {
    setLoading(true);
    try {
      const res = await carsApi.getNew();
      setResult({ type: "newCars", cars: res.data.data });
    } catch (err) {
      toast.error(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePurchasingPower = async () => {
    setLoading(true);
    try {
      const res = await statsApi.purchasingPower();
      setResult({ type: "power", data: res.data.data });
    } catch (err) {
      toast.error(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const handleMostExpensive = async () => {
    setLoading(true);
    try {
      const res = await carsApi.getMostExpensive();
      setResult({ type: "mostExpensive", car: res.data.data });
    } catch (err) {
      toast.error(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Отчёты и запросы</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="glass rounded-xl p-4 space-y-3">
          <h3 className="font-semibold">Найти покупателей для авто</h3>
          <Input
            placeholder="Марка"
            value={carParams.brand}
            onChange={(e) =>
              setCarParams({ ...carParams, brand: e.target.value })
            }
          />
          <Input
            placeholder="Модель"
            value={carParams.model}
            onChange={(e) =>
              setCarParams({ ...carParams, model: e.target.value })
            }
          />
          <Button onClick={handleFindCustomersForCar} className="w-full">
            Найти
          </Button>
        </div>

        <div className="glass rounded-xl p-4 space-y-3">
          <h3 className="font-semibold">Покупатели на модель</h3>
          <Input
            placeholder="Модель"
            value={carParams.model}
            onChange={(e) =>
              setCarParams({ ...carParams, model: e.target.value })
            }
          />
          <Button onClick={handleWantedModel} className="w-full">
            Показать
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <Button variant="secondary" onClick={handleUnderMileage}>
          Пробег &lt; 30 тыс.
        </Button>
        <Button variant="secondary" onClick={handleNewCars}>
          Новые автомобили
        </Button>
        <Button variant="secondary" onClick={handlePurchasingPower}>
          Покупательная способность
        </Button>
        <Button variant="secondary" onClick={handleMostExpensive}>
          Самый дорогой
        </Button>
      </div>

      {loading && <Loader />}

      {result && (
        <div className="glass rounded-xl p-4 mt-4 space-y-4">
          {result.type === "match" && (
            <>
              <h4 className="font-semibold">
                Покупатели для {result.car.brand} {result.car.model} (
                {result.car.year})
              </h4>
              {result.customers.length === 0 ? (
                <p className="text-white/50">Покупатели не найдены</p>
              ) : (
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="text-white/50">
                      <th className="p-2">ФИО</th>
                      <th className="p-2">Желаемая модель</th>
                      <th className="p-2">Макс. цена</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.customers.map((c) => (
                      <tr key={c.id} className="border-t border-white/5">
                        <td className="p-2">{c.full_name}</td>
                        <td className="p-2">
                          {c.desired_brand} {c.desired_model}
                        </td>
                        <td className="p-2">{formatPrice(c.max_price)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </>
          )}

          {result.type === "wanted" && (
            <>
              <h4 className="font-semibold">
                Покупатели, желающие модель "{result.model}"
              </h4>
              {result.customers.length === 0 ? (
                <p className="text-white/50">Нет заявок</p>
              ) : (
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="text-white/50">
                      <th className="p-2">ФИО</th>
                      <th className="p-2">Координаты</th>
                      <th className="p-2">Макс. цена</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.customers.map((c) => (
                      <tr key={c.id} className="border-t border-white/5">
                        <td className="p-2">{c.full_name}</td>
                        <td className="p-2">{c.coordinates}</td>
                        <td className="p-2">{formatPrice(c.max_price)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </>
          )}

          {(result.type === "underMileage" || result.type === "newCars") && (
            <>
              <h4 className="font-semibold">
                {result.type === "underMileage"
                  ? "Автомобили с пробегом < 30 000 км"
                  : "Новые автомобили"}
              </h4>
              {result.cars.length === 0 ? (
                <p className="text-white/50">Автомобили не найдены</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {result.cars.map((car) => (
                    <div key={car.id} className="bg-white/5 p-3 rounded-lg">
                      <p className="font-medium">
                        {car.brand} {car.model} ({car.year})
                      </p>
                      <p className="text-sm text-white/50">
                        {formatPrice(car.price)} | {car.mileage_km} км
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {result.type === "power" && (
            <>
              <h4 className="font-semibold">Покупательная способность</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-lg">
                  <p className="text-white/50 text-sm">
                    Суммарный бюджет покупателей
                  </p>
                  <p className="text-2xl font-bold">
                    {formatPrice(result.data.totalCustomerBudget)}
                  </p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg">
                  <p className="text-white/50 text-sm">
                    Суммарная стоимость авто
                  </p>
                  <p className="text-2xl font-bold">
                    {formatPrice(result.data.totalCarValue)}
                  </p>
                </div>
              </div>
            </>
          )}

          {result.type === "mostExpensive" && result.car && (
            <>
              <h4 className="font-semibold">Самый дорогой автомобиль</h4>
              <div className="bg-white/5 p-4 rounded-lg flex gap-4 items-center">
                <img
                  src={result.car.image_url || "/images/placeholder-car.jpg"}
                  alt=""
                  className="w-24 h-16 object-cover rounded"
                />
                <div>
                  <p className="font-medium">
                    {result.car.brand} {result.car.model} ({result.car.year})
                  </p>
                  <p className="text-lg font-bold text-accent">
                    {formatPrice(result.car.price)}
                  </p>
                  <p className="text-sm text-white/50">
                    {result.car.mileage_km} км, {result.car.condition}
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
