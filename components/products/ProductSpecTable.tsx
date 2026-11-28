import { Product } from "@/types";
import { AlertCircle, CheckCircle2 } from "lucide-react";

interface ProductSpecTableProps {
  product: Product;
}

export default function ProductSpecTable({ product }: ProductSpecTableProps) {
  const specs = [
    { label: "Available Sizes", value: product.availableSizes.join(" • ") },
    { label: "Paper & Materials", value: product.paperMaterials.join(" • ") },
    ...(product.gsmOptions && product.gsmOptions.length > 0
      ? [{ label: "GSM Weights", value: product.gsmOptions.join(" • ") }]
      : []),
    { label: "Printing Colors", value: product.printingColors.join(" • ") },
    { label: "Finishing Options", value: product.finishingOptions.join(" • ") },
    { label: "Minimum Order Quantity (MOQ)", value: product.minOrderQuantity },
    {
      label: "Standard Quantities",
      value: product.availableQuantities.map((q) => q.toLocaleString()).join(", ") + " units",
    },
    { label: "Production Turnaround", value: product.productionTime },
  ];

  return (
    <div className="space-y-6">
      <div className="border border-[#27272A] rounded-xs overflow-hidden bg-[#141416]">
        <div className="bg-[#0D0D10] px-6 py-4 border-b border-[#27272A]">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Technical Specifications & Options
          </h3>
          <p className="text-xs text-[#A1A1AA] font-light mt-0.5">
            Configurable parameters available for quotation
          </p>
        </div>

        <div className="divide-y divide-[#27272A]">
          {specs.map((item, idx) => (
            <div
              key={idx}
              className="px-6 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 text-xs hover:bg-[#0D0D10]/60 transition-colors"
            >
              <span className="font-semibold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>{item.label}</span>
              </span>
              <span className="sm:col-span-2 text-[#A1A1AA] font-light leading-relaxed">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Production & Capability Disclaimer */}
      <div className="p-4 bg-[#141416] border border-[#27272A] rounded-xs flex items-start gap-3 text-xs text-[#A1A1AA] leading-relaxed font-light">
        <AlertCircle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
        <p>
          <strong className="text-white font-medium">Specification Notice:</strong>{" "}
          Specifications listed above represent configurable sample parameters. Final paper stocks, custom Pantone ink formulations, exact die-lines, and delivery schedules are confirmed during official consultation and digital proof sign-off.
        </p>
      </div>
    </div>
  );
}
