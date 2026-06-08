import { useState } from "react";
import Button from "../common/Button";
import Select from "../common/Select";
import Input from "../common/Input";

export default function CarFilter({ onFilter }) {
  const [country, setCountry] = useState("");
  const [region, setRegion] = useState("");
  const [brand, setBrand] = useState("");
  const [condition, setCondition] = useState("");
  const [transmission, setTransmission] = useState("");
  const [maxMileage, setMaxMileage] = useState("");
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter({
      country,
      region,
      brand,
      condition,
      transmission,
      maxMileage: maxMileage ? Number(maxMileage) : undefined,
      priceFrom: priceFrom ? Number(priceFrom) : undefined,
      priceTo: priceTo ? Number(priceTo) : undefined,
    });
  };

  const countryOptions = [
    { value: "", label: "Страна покупки" },
    { value: "Корея", label: "Корея" },
    { value: "Китай", label: "Китай" },
    { value: "Япония", label: "Япония" },
    { value: "Германия", label: "Германия" },
    { value: "Россия", label: "Россия" },
  ];

  const brandOptions = [
    { value: "", label: "Марка" },
    { value: "Audi", label: "Audi" },
    { value: "BMW", label: "BMW" },
    { value: "Chery", label: "Chery" },
    { value: "Exeed", label: "Exeed" },
    { value: "Geely", label: "Geely" },
    { value: "Haval", label: "Haval" },
    { value: "Hyundai", label: "Hyundai" },
    { value: "Kia", label: "Kia" },
    { value: "Lada", label: "Lada" },
    { value: "Mazda", label: "Mazda" },
    { value: "Mercedes-Benz", label: "Mercedes-Benz" },
    { value: "Subaru", label: "Subaru" },
    { value: "Toyota", label: "Toyota" },
    { value: "Volkswagen", label: "Volkswagen" },
    { value: "ГАЗ", label: "ГАЗ" },
    { value: "УАЗ", label: "УАЗ" },
  ];

  const conditionOptions = [
    { value: "", label: "Состояние" },
    { value: "новая", label: "Новая" },
    { value: "с пробегом", label: "С пробегом" },
  ];

  const transmissionOptions = [
    { value: "", label: "Коробка передач" },
    { value: "АКПП", label: "АКПП" },
    { value: "МКПП", label: "МКПП" },
  ];

  return (
    <form onSubmit={handleSubmit} className="glass rounded-xl p-6 space-y-4">
      {/* Первая строка: страна, регион, марка */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Select
          options={countryOptions}
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />
        <Select
          options={[
            { value: "", label: "Город / регион клиента" },
            { value: "Москва", label: "Москва" },
            { value: "СПб", label: "Санкт-Петербург" },
            { value: "Владивосток", label: "Владивосток" },
          ]}
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        />
        <Select
          options={brandOptions}
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        />
      </div>

      {/* Вторая строка: состояние, коробка, пробег до */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Select
          options={conditionOptions}
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        />
        <Select
          options={transmissionOptions}
          value={transmission}
          onChange={(e) => setTransmission(e.target.value)}
        />
        <Input
          placeholder="Пробег до (км)"
          type="number"
          value={maxMileage}
          onChange={(e) => setMaxMileage(e.target.value)}
        />
      </div>

      {/* Третья строка: цена от, до, кнопка */}
      <div className="flex flex-col sm:flex-row items-end gap-4">
        <div className="flex gap-2 items-end w-full sm:w-auto">
          <Input
            placeholder="Цена от, ₽"
            type="number"
            value={priceFrom}
            onChange={(e) => setPriceFrom(e.target.value)}
          />
          <Input
            placeholder="до"
            type="number"
            value={priceTo}
            onChange={(e) => setPriceTo(e.target.value)}
          />
        </div>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full sm:w-auto"
        >
          Найти
        </Button>
      </div>
    </form>
  );
}
