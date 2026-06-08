import { useState, useEffect } from "react";
import { dealershipsApi } from "../../api/dealershipsApi";
import Loader from "../../components/common/Loader";
import toast from "react-hot-toast";

export default function DealershipsManagePage() {
  const [dealerships, setDealerships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dealershipsApi
      .getAll()
      .then((res) => setDealerships(res.data.data))
      .catch(() => toast.error("Ошибка загрузки"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Магазины</h1>
      <div className="glass rounded-xl p-4 space-y-2">
        {dealerships.map((d) => (
          <div key={d.id} className="flex justify-between text-white/80">
            <span>{d.name}</span>
            <span className="text-white/40">{d.address}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
