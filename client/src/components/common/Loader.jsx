export default function Loader({ size = "md" }) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };
  return (
    <div className="flex justify-center">
      <div
        className={`${sizeClasses[size]} border-2 border-white/20 border-t-accent rounded-full animate-spin`}
      />
    </div>
  );
}
