type InputFieldProps = {
  id: string;
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  type?: string;
};

export default function InputField({
  id,
  label,
  placeholder,
  value,
  onChange,
  error,
  disabled = false,
  required = false,
  type = "text",
}: InputFieldProps) {
  const inputClasses = (hasError: boolean) =>
    [
      "w-full rounded-xl border bg-slate-900/70 px-4 py-3 text-white transition outline-none",
      "placeholder:text-slate-500 focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-950",
      hasError
        ? "border-red-500/50 focus:ring-red-500"
        : "border-white/10 focus:ring-indigo-500 hover:border-white/20",
    ].join(" ");

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="ml-1 text-sm font-medium text-slate-200">
        {label} {required && <span className="text-indigo-400">*</span>}
      </label>

      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        disabled={disabled}
        className={inputClasses(!!error)}
      />

      {error && (
        <p
          id={`${id}-error`}
          aria-live="polite"
          className="ml-1 text-xs font-medium text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}
