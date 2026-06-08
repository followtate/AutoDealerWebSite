import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().min(3, "Минимум 3 символа"),
  password: z.string().min(4, "Минимум 4 символа"),
});

export const registerSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(4),
  fullName: z.string().min(1, "Введите ФИО"),
  role: z.enum(["customer", "manager"]),
});

export const carSchema = z.object({
  brand: z.string().min(1, "Обязательно"),
  model: z.string().min(1),
  year: z.coerce
    .number()
    .int()
    .min(1900)
    .max(new Date().getFullYear() + 1),
  powerHp: z.coerce.number().positive(),
  transmission: z.enum(["АКПП", "МКПП"]),
  condition: z.enum(["новая", "с пробегом"]),
  mileageKm: z.coerce.number().min(0),
  features: z.string().optional(),
  price: z.coerce.number().positive(),
  dealershipId: z.coerce.number().int().positive(),
  imageUrl: z.string().url().optional(),
});

export const customerSchema = z.object({
  fullName: z.string().min(1),
  coordinates: z.string().optional(),
  desiredBrand: z.string().optional(),
  desiredModel: z.string().optional(),
  desiredYearMin: z.coerce.number().int().optional(),
  desiredPowerMin: z.coerce.number().optional(),
  desiredTransmission: z.enum(["АКПП", "МКПП", ""]).optional(),
  desiredCondition: z.enum(["новая", "с пробегом", ""]).optional(),
  maxPrice: z.coerce.number().positive("Цена должна быть больше 0"),
});
