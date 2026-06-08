import { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import { ordersApi } from "../../api/ordersApi";
import { customersApi } from "../../api/customersApi";
import { Car, FileText, User, MapPin, Phone, Key } from "lucide-react";
import { formatPrice } from "../../utils/formatPrice";
import Loader from "../../components/common/Loader";

export default function CustomerProfilePage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("orders");
  const [orders, setOrders] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersRes, requestsRes] = await Promise.all([
          ordersApi.getMy(),
          customersApi.getMyRequests(),
        ]);
        setOrders(ordersRes.data.data);
        setRequests(requestsRes.data.data);
      } catch (err) {
        console.error("Ошибка загрузки данных профиля:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (!user) return null;

  const tabs = [
    { id: "orders", label: "Мои заказы", icon: Car },
    { id: "requests", label: "Мои заявки", icon: FileText },
    { id: "profile", label: "Профиль", icon: User },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pt-20">
      <h1 className="text-2xl font-bold mb-6">Личный кабинет</h1>
      <div className="flex gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-accent text-white"
                : "bg-surface-light text-white/70 hover:text-white hover:bg-surface"
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="glass rounded-xl p-6">
        {activeTab === "orders" && (
          <div>
            <h2 className="text-lg font-semibold mb-4">Мои заказы</h2>
            {loading ? (
              <Loader />
            ) : orders.length === 0 ? (
              <p className="text-white/50">У вас пока нет заказов</p>
            ) : (
              <ul className="space-y-4">
                {orders.map((order) => (
                  <li
                    key={order.id}
                    className="flex gap-4 items-center bg-white/5 p-4 rounded-lg"
                  >
                    <img
                      src={order.image_url || "/images/placeholder-car.jpg"}
                      alt={`${order.brand} ${order.model}`}
                      className="w-20 h-14 object-cover rounded"
                    />
                    <div className="flex-1">
                      <div className="font-medium">
                        {order.brand} {order.model}, {order.year}
                      </div>
                      <div className="text-white/50 text-sm">
                        {formatPrice(order.price)}
                      </div>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        order.status === "Доставлен"
                          ? "bg-green-500/20 text-green-400"
                          : order.status === "Обрабатывается"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {order.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {activeTab === "requests" && (
          <div>
            <h2 className="text-lg font-semibold mb-4">Мои заявки</h2>
            {loading ? (
              <Loader />
            ) : requests.length === 0 ? (
              <p className="text-white/50">Нет активных заявок</p>
            ) : (
              <ul className="space-y-3">
                {requests.map((req) => (
                  <li
                    key={req.id}
                    className="flex justify-between items-center bg-white/5 p-3 rounded-lg"
                  >
                    <div>
                      <span className="font-medium">
                        {req.desired_brand ? req.desired_brand + " " : ""}
                        {req.desired_model || "Любая модель"}
                      </span>
                      <span className="text-white/50 text-sm ml-3">
                        до {formatPrice(req.max_price)}
                      </span>
                    </div>
                    <span className="px-2 py-1 rounded-full text-xs bg-yellow-500/20 text-yellow-400">
                      В обработке
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {activeTab === "profile" && (
          <div>
            <h2 className="text-lg font-semibold mb-4">Мои данные</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-white/70">
                <User size={18} />
                <span className="text-white font-medium">
                  {user?.fullName || "Имя не указано"}
                </span>
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <MapPin size={18} />
                <span>
                  Город: <span className="text-white">Москва</span>
                </span>
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <Phone size={18} />
                <span>
                  Телефон: <span className="text-white">8 (965) 679-22-32</span>
                </span>
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <Key size={18} />
                <span>
                  Логин: <span className="text-white">{user?.username}</span>
                </span>
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <Key size={18} />
                <span>
                  Пароль: <span className="text-white">••••••••</span>
                </span>
                <button
                  className="text-accent text-sm hover:underline ml-2"
                  onClick={() => alert("Функция в разработке")}
                >
                  Сменить пароль
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
