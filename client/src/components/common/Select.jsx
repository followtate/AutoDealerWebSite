import { forwardRef } from "react";
import { clsx } from "clsx";

const Select = forwardRef(
  ({ label, options, error, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm text-white/70 mb-1">{label}</label>
        )}
        <select
          ref={ref}
          className={clsx(
            "w-full bg-surface-light border border-white/10 rounded-md px-3 py-2 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent appearance-none",
            error && "border-red-500",
            className,
          )}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
      </div>
    );
  },
);
Select.displayName = "Select";
export default Select;
