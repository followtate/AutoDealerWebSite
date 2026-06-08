import { forwardRef } from "react";
import { clsx } from "clsx";

const Input = forwardRef(({ label, error, className, ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm text-white/70 mb-1">{label}</label>
      )}
      <input
        ref={ref}
        className={clsx(
          "w-full bg-surface-light border border-white/10 rounded-md px-3 py-2 text-white placeholder-white/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent",
          error && "border-red-500",
          className,
        )}
        {...props}
      />
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
});
Input.displayName = "Input";
export default Input;
