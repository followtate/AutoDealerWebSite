export default function CarSpecs({ mileage, powerHp, transmission }) {
  const formatMileage = (km) => {
    if (km === null || km === undefined) return "—";
    return `${km.toLocaleString("ru-RU")} км`;
  };

  return (
    <div className="flex gap-3 text-sm text-white/50">
      <span>{formatMileage(mileage)}</span>
      <span>/</span>
      <span>{powerHp ? `${powerHp} л.с.` : "—"}</span>
      <span>/</span>
      <span>{transmission || "—"}</span>
    </div>
  );
}
