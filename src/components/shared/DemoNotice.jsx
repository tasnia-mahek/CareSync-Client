import { Info } from "lucide-react";

export function DemoNotice({ children }) {
  return (
    <p className="flex items-start gap-2 rounded-lg border border-[#e9d8e8] bg-lilac-soft px-4 py-3 text-xs leading-5 text-muted">
      <Info aria-hidden="true" className="mt-0.5 shrink-0 text-plum" size={16} />
      <span>{children}</span>
    </p>
  );
}
