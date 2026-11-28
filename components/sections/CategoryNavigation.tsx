import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { productCategories } from "@/data/categories";
import SectionHeading from "@/components/ui/SectionHeading";

export default function CategoryNavigation() {
  return (
    <section className="py-20 md:py-28 bg-[#0D0D10] border-b border-[#27272A]" id="categories">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          overline="Complete Printing Catalog"
          title="Explore Our Core Product Categories"
          description="Engineered across seven dedicated printing and manufacturing divisions to fulfill corporate, retail, and experiential branding requirements."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-14">
          {productCategories.map((category) => (
            <div
              key={category.id}
              className="group bg-[#141416] border border-[#27272A] rounded-xs overflow-hidden flex flex-col justify-between transition-all duration-300 hover:bg-[#0D0D10] hover:shadow-2xl hover:shadow-[#14243A]/15 hover:border-[#D4AF37]"
            >
              <div>
                {/* Category Image Header */}
                <div className="relative aspect-16/10 w-full overflow-hidden bg-[#0D0D10]">
                  <Image
                    src={category.featuredImage}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white">
                    <span className="text-[10px] font-semibold uppercase tracking-wider bg-[#050505]/85 border border-[#27272A] backdrop-blur-xs px-2.5 py-1 rounded-xs">
                      {category.itemCountDescription}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 space-y-3">
                  <h3 className="text-lg font-serif font-medium text-white group-hover:text-[#D4AF37] transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] font-light leading-relaxed line-clamp-2">
                    {category.description}
                  </p>

                  {/* Sub-item links */}
                  <div className="pt-2 border-t border-[#27272A] space-y-1">
                    {category.popularProductNames.slice(0, 3).map((item, idx) => (
                      <div
                        key={idx}
                        className="text-[11px] text-[#A1A1AA] font-light flex items-center gap-1.5"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#D4AF37]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-5 sm:p-6 pt-0">
                <Link
                  href={`/products?category=${category.id}`}
                  className="w-full inline-flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-white group-hover:text-[#D4AF37] pt-3 border-t border-[#27272A] transition-colors"
                >
                  <span>Browse Category</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}

          {/* Catalog Index Card */}
          <div className="bg-[#18181B] border border-[#14243A] text-white p-6 sm:p-8 rounded-xs flex flex-col justify-between space-y-6 shadow-xl">
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-widest text-[#F3E5AB] font-semibold">
                Direct Catalog Access
              </span>
              <h3 className="text-2xl font-serif font-light leading-tight text-white">
                All 66 Printing Formats In One Catalog
              </h3>
              <p className="text-xs text-[#DED8CE] font-light leading-relaxed">
                Filter by technique, paper GSM, finishing, or minimum order quantities across all commercial categories.
              </p>
            </div>

            <div>
              <Link
                href="/products"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#D4AF37] hover:bg-[#AA7C11] text-white text-xs font-bold uppercase tracking-wider rounded-xs transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
              >
                <Layers className="w-4 h-4" />
                <span>View Full Catalog</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
