"use client";

import { Printer } from "lucide-react";

interface PrintWorksheetButtonProps {
  className?: string;
  label?: string;
}

export function PrintWorksheetButton({
  className = "btn btn-white",
  label = "A4プリントを一発印刷",
}: PrintWorksheetButtonProps) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.print()}
    >
      <Printer size={16} />
      {label}
    </button>
  );
}
