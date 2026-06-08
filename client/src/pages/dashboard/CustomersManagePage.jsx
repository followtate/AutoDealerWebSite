import { useState, useEffect } from "react";
import { customersApi } from "../../api/customersApi";
import Button from "../../components/common/Button";
import Modal from "../../components/common/Modal";
import CustomerForm from "../../components/forms/CustomerForm";
import toast from "react-hot-toast";
import Loader from "../../components/common/Loader";
import { Trash2 } from "lucide-react";
import { formatPrice } from "../../utils/formatPrice";

export default function CustomersManagePage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchCustomers = () => {
    setLoading(true);
    customersApi
      .getAll()
      .then((res) => setCustomers(res.data.data))
      .catch((err) => toast.error(err.response?.data?.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleCreate = async (data) => {
    try {
      await customersApi.create(data);
      toast.success("Покупатель добавлен");
      setModalOpen(false);
      fetchCustomers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Ошибка");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Удалить покупателя?")) return;
    try {
      await customersApi.delete(id);
      toast.success("Удалено");
      fetchCustomers();
    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Покупатели</h1>
        <Button onClick={() => setModalOpen(true)}>Добавить</Button>
      </div>
      {loading ? (
        <Loader />
      ) : (
        <div className="glass rounded-xl overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10 text-sm text-white/50">
                <th className="p-3">ФИО</th>
                <th className="p-3">Желаемая модель</th>
                <th className="p-3">Макс. цена</th>
                <th className="p-3">Действия</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((cust) => (
                <tr
                  key={cust.id}
                  className="border-b border-white/5 hover:bg-white/5"
                >
                  <td className="p-3">{cust.full_name}</td>
                  <td className="p-3">
                    {cust.desiredBrand} {cust.desired_model || ""}
                  </td>
                  <td className="p-3">{formatPrice(cust.max_price)}</td>
                  <td className="p-3">
                    <button
                      onClick={() => handleDelete(cust.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Новый покупатель"
      >
        <CustomerForm onSubmit={handleCreate} />
      </Modal>
    </div>
  );
}
