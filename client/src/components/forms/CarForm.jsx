import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { carSchema } from "../../utils/validators";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

export default function CarForm({ onSubmit, initialData = {} }) {
  const fileInputRef = useRef(null);
  const [newFiles, setNewFiles] = useState([]);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(carSchema),
    defaultValues: initialData,
  });

  const handleFormSubmit = (data) => {
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      if (key === "images") return;
      formData.append(key, data[key]);
    });
    if (fileInputRef.current?.files.length > 0) {
      for (const file of fileInputRef.current.files) {
        formData.append("images", file);
      }
    }
    onSubmit(formData);
  };

  const previewUrls = newFiles.map((f) => URL.createObjectURL(f));

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <Input
        label="Фирма"
        {...register("brand")}
        error={errors.brand?.message}
      />
      <Input
        label="Модель"
        {...register("model")}
        error={errors.model?.message}
      />
      <Input
        label="Год выпуска"
        type="number"
        {...register("year")}
        error={errors.year?.message}
      />
      <Input
        label="Мощность (л.с.)"
        type="number"
        {...register("powerHp")}
        error={errors.powerHp?.message}
      />
      <Select
        label="Коробка"
        options={[
          { value: "", label: "Выберите" },
          { value: "АКПП", label: "АКПП" },
          { value: "МКПП", label: "МКПП" },
        ]}
        {...register("transmission")}
        error={errors.transmission?.message}
      />
      <Select
        label="Состояние"
        options={[
          { value: "", label: "Выберите" },
          { value: "новая", label: "Новая" },
          { value: "с пробегом", label: "С пробегом" },
        ]}
        {...register("condition")}
        error={errors.condition?.message}
      />
      <Input
        label="Пробег (км)"
        type="number"
        {...register("mileageKm")}
        error={errors.mileageKm?.message}
      />
      <Input label="Особенности" {...register("features")} />
      <Input
        label="Цена (₽)"
        type="number"
        {...register("price")}
        error={errors.price?.message}
      />
      <Input
        label="ID магазина"
        type="number"
        {...register("dealershipId")}
        error={errors.dealershipId?.message}
      />

      <div>
        <label className="block text-sm text-white/70 mb-1">Фотографии</label>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => setNewFiles(Array.from(e.target.files || []))}
          className="w-full bg-surface-light border border-white/10 rounded-md px-3 py-2 text-white file:mr-3 file:py-1 file:px-3 file:rounded file:bg-accent file:text-white file:border-0"
        />
        {previewUrls.length > 0 && (
          <div className="flex gap-2 mt-2 flex-wrap">
            {previewUrls.map((url, i) => (
              <img
                key={i}
                src={url}
                alt=""
                className="h-20 w-20 object-cover rounded"
              />
            ))}
          </div>
        )}
      </div>

      <Button type="submit" className="w-full">
        Сохранить автомобиль
      </Button>
    </form>
  );
}
