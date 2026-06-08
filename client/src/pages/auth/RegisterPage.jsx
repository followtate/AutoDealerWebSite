import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../../utils/validators";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import Input from "../../components/common/Input";
import Select from "../../components/common/Select";
import Button from "../../components/common/Button";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "customer" },
  });

  const onSubmit = async (data) => {
    try {
      await registerUser(data);
      toast.success("Регистрация успешна!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Ошибка регистрации");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 px-4">
      <h1 className="text-2xl font-bold text-center mb-8">Регистрация</h1>
      <div className="glass rounded-xl p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Имя пользователя"
            {...register("username")}
            error={errors.username?.message}
          />
          <Input
            label="Пароль"
            type="password"
            {...register("password")}
            error={errors.password?.message}
          />
          <Input
            label="ФИО"
            {...register("fullName")}
            error={errors.fullName?.message}
          />
          <Select
            label="Роль"
            options={[
              { value: "customer", label: "Покупатель" },
              { value: "manager", label: "Менеджер" },
            ]}
            {...register("role")}
          />
          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Создание..." : "Зарегистрироваться"}
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-white/50">
          Уже есть аккаунт?{" "}
          <Link to="/login" className="text-accent hover:underline">
            Войти
          </Link>
        </p>
      </div>
    </div>
  );
}
