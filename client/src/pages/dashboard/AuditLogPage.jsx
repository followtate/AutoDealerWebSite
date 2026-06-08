import { useState, useEffect } from "react";
import api from "../../api/axiosInstance";
import Loader from "../../components/common/Loader";
import toast from "react-hot-toast";

export default function AuditLogPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/audit")
      .then((res) => setLogs(res.data.data))
      .catch(() => toast.error("Ошибка загрузки логов"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Журнал действий</h1>
      <div className="glass rounded-xl overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-white/50">
              <th className="p-3">Дата</th>
              <th className="p-3">Пользователь</th>
              <th className="p-3">Действие</th>
              <th className="p-3">Сущность</th>
              <th className="p-3">ID</th>
              <th className="p-3">Детали</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr
                key={log.id}
                className="border-b border-white/5 hover:bg-white/5"
              >
                <td className="p-3">
                  {new Date(log.createdAt).toLocaleString()}
                </td>
                <td className="p-3">{log.userId}</td>
                <td className="p-3">{log.action}</td>
                <td className="p-3">{log.entity}</td>
                <td className="p-3">{log.entityId}</td>
                <td className="p-3 max-w-xs truncate">
                  {JSON.stringify(log.details)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
