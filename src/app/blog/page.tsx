import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Calendar, User } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CtaBanner from "@/components/sections/CtaBanner";
import { blogPosts } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog & Printing Insights Dubai | GLOSPRINT",
  description:
    "Expert technical articles, luxury packaging trends, paper guides, and commercial print insights for marketing directors and founders in Dubai and the GCC.",
  canonicalPath: "/blog",
  keywords: [
    "Dubai Printing Blog",
    "Luxury Packaging Insights",
    "Offset vs Digital Printing Guide",
    "Print Craftsmanship UAE",
  ],
});

export default function BlogListingPage() {
  return (
    <>
      {/* Page Header */}
      <div className="bg-[#EEEAE2] border-b border-[#DED8CE] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "Blog", url: "/blog" }]} />
          
          <div className="mt-6 max-w-3xl">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#B8734E]">
              Knowledge & Insights
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-light text-[#14243A] font-serif leading-tight">
              The GLOSPRINT Journal
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#626B75] font-light leading-relaxed">
              Explore in-depth technical guides, luxury embellishment tutorials, and strategic packaging analysis from our master print engineers in Dubai.
            </p>
          </div>
        </div>
      </div>

      {/* Blog Articles Grid */}
      <section className="py-20 md:py-28 bg-[#FAF8F3] border-b border-[#DED8CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col bg-[#FFFFFF] hover:bg-[#EEEAE2] border border-[#DED8CE] rounded-xs overflow-hidden transition-all duration-300 hover:border-[#B8734E] hover:shadow-2xl hover:shadow-[#14243A]/15"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#EEEAE2]">
                  <Image
                    src={post.image}
                    alt={`${post.title} — GLOSPRINT`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14243A]/75 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#FAF8F3]/90 backdrop-blur-xs text-xs font-semibold uppercase tracking-wider text-[#14243A] rounded-xs border border-[#DED8CE]">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 text-xs text-[#626B75]">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#B8734E]" />
                        <span>{post.publishDate || post.date}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#B8734E]" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-medium font-serif text-[#14243A] group-hover:text-[#B8734E] transition-colors leading-snug">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-sm text-[#626B75] line-clamp-3 leading-relaxed font-light">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Footer of Card */}
                  <div className="pt-4 border-t border-[#DED8CE] flex items-center justify-between">
                    <span className="text-xs text-[#626B75] flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#B8734E]" />
                      <span className="text-[#626B75]">{post.author.name}</span>
                    </span>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#14243A] group-hover:text-[#B8734E] transition-colors"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
