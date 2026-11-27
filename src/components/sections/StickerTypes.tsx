import Image from "next/image";
import Link from "next/link";

const stickerTypes = [
  { name: "Custom Stickers", tagline: "Any design, any size", image: "/stickers/1.jpg" },
  { name: "Logo Stickers", tagline: "Showcase your brand", image: "/stickers/2.jpg" },
  { name: "Vinyl Stickers", tagline: "Durable & waterproof", image: "/stickers/4.jpg" },
  { name: "Product Stickers", tagline: "Enhance your products", image: "/stickers/3.jpg" },
  { name: "Label Stickers", tagline: "Organize with style", image: "/stickers/5.jpg" },
  { name: "Business Stickers", tagline: "Make a lasting impression", image: "/stickers/6.jpg" },
];

export default function StickerTypes() {
  return (
    <section className="bg-[#FAF8F3] pb-14 pt-16 md:pb-20 md:pt-24" id="sticker-types">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-14 bg-[#B8734E]/60 sm:w-20" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#14243A]">
              Our Sticker Types
            </span>
            <span className="h-px w-14 bg-[#B8734E]/60 sm:w-20" />
          </div>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-[#14243A] sm:text-4xl md:text-[2.75rem]">
            Stickers for Every <span className="text-[#B8734E]">Need</span>
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {stickerTypes.map((type) => (
            <Link
              key={type.name}
              href="/products?category=stickers-labels"
              className="group flex flex-col items-center rounded-2xl border border-[#DED8CE] bg-[#EEEAE2] p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#B8734E]/60 hover:bg-[#FFFFFF] hover:shadow-[0_20px_40px_-28px_rgba(20,36,58,0.45)]"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#FFFFFF]">
                <Image
                  src={type.image}
                  alt={type.name}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3 text-sm font-semibold text-[#14243A] transition-colors group-hover:text-[#B8734E] sm:text-base">
                {type.name}
              </h3>
              <p className="mt-0.5 text-[11px] leading-snug text-[#626B75]">
                {type.tagline}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
