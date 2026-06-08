import { useNavigate } from "react-router-dom";
import CustomerForm from "../../components/forms/CustomerForm";
import toast from "react-hot-toast";
import { customersApi } from "../../api/customersApi";

export default function RequestPage() {
  const navigate = useNavigate();

  const handleCreate = async (data) => {
    try {
      await customersApi.create(data);
      toast.success("Заявка успешно отправлена!");
      navigate("/profile");
    } catch (err) {
      toast.error(err.response?.data?.message || "Ошибка отправки заявки");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 px-4">
      <h1 className="text-2xl font-bold text-center mb-8">Оставить заявку</h1>
      <div className="glass rounded-xl p-6">
        <CustomerForm onSubmit={handleCreate} />
      </div>
    </div>
  );
}
