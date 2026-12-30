"use client";

import { PrinterIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export function PrintButton() {
  return (
    <Button
      variant="outline"
      size="lg"
      className="h-11 px-5 text-[15px]"
      onClick={() => {
        window.print();
      }}
    >
      <PrinterIcon data-icon="inline-start" />
      Print
    </Button>
  );
}
