import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { customerSchema } from "../../utils/validators";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

export default function CustomerForm({ onSubmit, initialData = {} }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(customerSchema),
    defaultValues: initialData,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="ФИО"
        {...register("fullName")}
        error={errors.fullName?.message}
      />
      <Input label="Координаты (адрес/телефон)" {...register("coordinates")} />
      <Input label="Желаемая марка" {...register("desiredBrand")} />
      <Input label="Желаемая модель" {...register("desiredModel")} />
      <Input
        label="Мин. год выпуска"
        type="number"
        {...register("desiredYearMin")}
      />
      <Input
        label="Мин. мощность (л.с.)"
        type="number"
        {...register("desiredPowerMin")}
      />
      <Select
        label="Желаемая коробка"
        options={[
          { value: "", label: "Не важно" },
          { value: "АКПП", label: "АКПП" },
          { value: "МКПП", label: "МКПП" },
        ]}
        {...register("desiredTransmission")}
      />
      <Select
        label="Желаемое состояние"
        options={[
          { value: "", label: "Не важно" },
          { value: "новая", label: "Новая" },
          { value: "с пробегом", label: "С пробегом" },
        ]}
        {...register("desiredCondition")}
      />
      <Input
        label="Максимальная цена (₽)"
        type="number"
        {...register("maxPrice")}
        error={errors.maxPrice?.message}
      />
      <Button type="submit" className="w-full">
        Сохранить заявку
      </Button>
    </form>
  );
}
