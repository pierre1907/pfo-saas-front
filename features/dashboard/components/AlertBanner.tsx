import { AlertTriangle } from "lucide-react";

interface Props {
  count: number;
  label: string;
  danger?: boolean;
}

export default function AlertBanner({
  count,
  label,
  danger,
}: Props) {
  if (count === 0) return null;

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm ${
        danger
          ? "bg-red-50 text-red-700"
          : "bg-amber-50 text-amber-700"
      }`}
    >
      <AlertTriangle size={16} />
      <strong>{count}</strong> {label}
    </div>
  );
}