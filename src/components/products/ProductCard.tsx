import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Layers, Sparkles } from "lucide-react";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <div className="group bg-[#FFFFFF] border border-[#DED8CE] rounded-xs overflow-hidden flex flex-col transition-all duration-300 hover:bg-[#EEEAE2] hover:shadow-2xl hover:shadow-[#14243A]/15 hover:border-[#B8734E]">
      {/* Product Image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-4/3 overflow-hidden bg-[#EEEAE2] block"
      >
        <Image
          src={product.heroImage}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14243A]/70 via-transparent to-transparent opacity-60 group-hover:opacity-35 transition-opacity" />

        {/* Category Badge */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span className="text-[10px] font-semibold uppercase tracking-wider bg-[#FAF8F3]/90 backdrop-blur-xs text-[#14243A] border border-[#DED8CE] px-2.5 py-1 rounded-xs shadow-xs">
            {product.categoryName.split("&")[0].trim()}
          </span>
          {product.isFeatured && (
            <span className="text-[10px] font-bold uppercase tracking-wider bg-[#B8734E] text-[#FAF8F3] px-2 py-1 rounded-xs shadow-xs flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" />
              <span>Featured</span>
            </span>
          )}
        </div>

        {/* MOQ Tag */}
        <div className="absolute bottom-3 right-3 z-10">
          <span className="text-[10px] font-medium bg-[#FAF8F3]/90 backdrop-blur-xs text-[#626B75] border border-[#DED8CE] px-2.5 py-1 rounded-xs">
            MOQ: {product.minOrderQuantity}
          </span>
        </div>
      </Link>

      {/* Card Details */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-base sm:text-lg font-serif font-medium text-[#14243A] group-hover:text-[#B8734E] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-[#626B75] line-clamp-2 leading-relaxed font-light">
            {product.shortDescription}
          </p>
        </div>

        {/* Quick Specs Snippets */}
        <div className="pt-3 border-t border-[#DED8CE] space-y-1.5 text-[11px] text-[#626B75]">
          <div className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#B8734E] shrink-0" />
            <span className="line-clamp-1">
              <strong className="text-[#626B75] font-medium">Stock:</strong>{" "}
              {product.paperMaterials[0]}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#B8734E] shrink-0" />
            <span className="line-clamp-1">
              <strong className="text-[#626B75] font-medium">Lead Time:</strong>{" "}
              {product.productionTime.split("(")[0].trim()}
            </span>
          </div>
        </div>

        {/* Card Actions */}
        <div className="pt-2 flex items-center gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#14243A] bg-[#EEEAE2] border border-[#DED8CE] hover:border-[#B8734E] hover:text-[#B8734E] transition-all rounded-xs"
          >
            <span>Specs & Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href={`/request-quote?product=${encodeURIComponent(product.name)}&category=${product.categoryId}`}
            className="inline-flex items-center justify-center px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FAF8F3] bg-[#B8734E] hover:bg-[#C98A63] transition-colors rounded-xs shadow-xs"
            title="Request a Custom Quote"
          >
            Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
