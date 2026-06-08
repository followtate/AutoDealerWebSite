import LoginForm from "../../components/forms/LoginForm";
import { Link } from "react-router-dom";

export default function LoginPage() {
  return (
    <div className="max-w-md mx-auto mt-16 px-4">
      <h1 className="text-2xl font-bold text-center mb-8">
        Вход в личный кабинет
      </h1>
      <div className="glass rounded-xl p-6">
        <LoginForm />
        <p className="mt-4 text-center text-sm text-white/50">
          Ещё нет аккаунта?{" "}
          <Link to="/register" className="text-accent hover:underline">
            Зарегистрироваться
          </Link>
        </p>
      </div>
    </div>
  );
}
