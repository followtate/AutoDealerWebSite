import { useState, useEffect } from "react";
import { carsApi } from "../../api/carsApi";
import Button from "../../components/common/Button";
import Modal from "../../components/common/Modal";
import CarForm from "../../components/forms/CarForm";
import toast from "react-hot-toast";
import Loader from "../../components/common/Loader";
import { Pencil, Trash2 } from "lucide-react";
import { formatPrice } from "../../utils/formatPrice";

export default function CarsManagePage() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState(null);

  const fetchCars = () => {
    setLoading(true);
    carsApi
      .getAll()
      .then((res) => setCars(res.data.data))
      .catch((err) => toast.error(err.response?.data?.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleCreate = async (formData) => {
    try {
      await carsApi.create(formData);
      toast.success("Автомобиль создан");
      setModalOpen(false);
      fetchCars();
    } catch (err) {
      toast.error(err.response?.data?.message || "Ошибка");
    }
  };

  const handleUpdate = async (formData) => {
    try {
      await carsApi.update(editingCar.id, formData);
      toast.success("Автомобиль обновлён");
      setModalOpen(false);
      setEditingCar(null);
      fetchCars();
    } catch (err) {
      toast.error(err.response?.data?.message || "Ошибка");
    }
  };
  const handleDelete = async (id) => {
    if (!confirm("Удалить автомобиль?")) return;
    try {
      await carsApi.delete(id);
      toast.success("Удалено");
      fetchCars();
    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  const openEdit = (car) => {
    setEditingCar(car);
    setModalOpen(true);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Управление автомобилями</h1>
        <Button
          onClick={() => {
            setEditingCar(null);
            setModalOpen(true);
          }}
        >
          Добавить
        </Button>
      </div>
      {loading ? (
        <Loader />
      ) : (
        <div className="glass rounded-xl overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10 text-sm text-white/50">
                <th className="p-3">Марка/Модель</th>
                <th className="p-3">Год</th>
                <th className="p-3">Цена</th>
                <th className="p-3">Состояние</th>
                <th className="p-3">Фото</th>
                <th className="p-3">Действия</th>
              </tr>
            </thead>
            <tbody>
              {cars.map((car) => (
                <tr
                  key={car.id}
                  className="border-b border-white/5 hover:bg-white/5"
                >
                  <td className="p-3">
                    {car.brand} {car.model}
                  </td>
                  <td className="p-3">{car.year}</td>
                  <td className="p-3">{formatPrice(car.price)}</td>
                  <td className="p-3">{car.condition}</td>
                  <td className="p-3">
                    <img
                      src={car.image_url || "/images/placeholder-car.jpg"}
                      alt=""
                      className="w-12 h-12 object-cover rounded"
                    />
                  </td>
                  <td className="p-3 flex gap-2">
                    <button
                      onClick={() => openEdit(car)}
                      className="text-white/50 hover:text-white"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(car.id)}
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
        onClose={() => {
          setModalOpen(false);
          setEditingCar(null);
        }}
        title={editingCar ? "Редактировать автомобиль" : "Новый автомобиль"}
      >
        <CarForm
          initialData={editingCar || {}}
          onSubmit={editingCar ? handleUpdate : handleCreate}
        />
      </Modal>
    </div>
  );
}
