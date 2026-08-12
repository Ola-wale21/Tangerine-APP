export function Field({ label, children }) {
  return (
    <div className="flex flex-col gap-1.5 mb-4">
      <label className="text-xs font-medium text-[#C45E00] tracking-wide">
        {label}
      </label>
      {children}
    </div>
  );
}