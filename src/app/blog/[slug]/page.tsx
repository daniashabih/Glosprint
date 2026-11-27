import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, User, ArrowRight, Tag, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import CtaBanner from "@/components/sections/CtaBanner";
import ProductCard from "@/components/products/ProductCard";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { getProductBySlug } from "@/data/products";
import { createArticleSchema } from "@/lib/structured-data";
import { buildMetadata } from "@/lib/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | GLOSPRINT Dubai",
    };
  }

  return buildMetadata({
    title: `${post.title} | GLOSPRINT Journal`,
    description: post.metaDescription || post.excerpt,
    canonicalPath: `/blog/${post.slug}`,
    keywords: post.tags,
    image: post.image,
    type: "article",
    publishedTime: post.publishDate,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleSchema = createArticleSchema(post);

  // Related articles
  const relatedPosts = (post.relatedArticleSlugs || [])
    .map((s) => getBlogPostBySlug(s))
    .filter((p): p is typeof post => Boolean(p))
    .slice(0, 2);

  const fallbackRelated = relatedPosts.length > 0
    ? relatedPosts
    : blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  // Related products
  const relatedProducts = (post.relatedProductSlugs || [])
    .map((s) => getProductBySlug(s))
    .filter((prod): prod is NonNullable<typeof prod> => Boolean(prod))
    .slice(0, 3);

  return (
    <>
      <JsonLd data={articleSchema} />

      {/* Article Header */}
      <div className="bg-[#EEEAE2] border-b border-[#DED8CE] py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Blog", url: "/blog" },
              { name: post.title, url: `/blog/${post.slug}` },
            ]}
          />

          <div className="mt-8 space-y-6">
            <span className="inline-block px-3 py-1 bg-[#FFFFFF] border border-[#B8734E]/40 text-[#B8734E] text-xs font-semibold uppercase tracking-wider rounded-xs">
              {post.category}
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light font-serif text-[#14243A] leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs sm:text-sm text-[#626B75] border-t border-[#DED8CE]">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#B8734E]" />
                <span className="text-[#14243A] font-medium">{post.author.name}</span>
                <span className="text-[#626B75]">({post.author.role})</span>
              </span>
              <span className="flex items-center gap-2 text-[#626B75]">
                <Calendar className="w-4 h-4 text-[#B8734E]" />
                <span>{post.publishDate}</span>
              </span>
              <span className="flex items-center gap-2 text-[#626B75]">
                <Clock className="w-4 h-4 text-[#B8734E]" />
                <span>{post.readTime}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="relative aspect-16/9 rounded-xs overflow-hidden border border-[#DED8CE] bg-[#FFFFFF] shadow-2xl">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>
      </div>

      {/* Article Body */}
      <article className="py-16 md:py-24 bg-[#FAF8F3] border-b border-[#DED8CE]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <p className="text-lg sm:text-xl text-[#14243A] font-light leading-relaxed italic border-l-2 border-[#B8734E] pl-4">
            {post.excerpt}
          </p>

          <div className="space-y-6 text-[#626B75] leading-relaxed text-base sm:text-lg font-light">
            {post.introduction && (
              <p className="whitespace-pre-line leading-relaxed">
                {post.introduction}
              </p>
            )}

            {post.sections &&
              post.sections.map((section, sIndex) => (
                <div key={sIndex} className="pt-6 space-y-4">
                  <h2 className="text-2xl font-light font-serif text-[#14243A] tracking-tight">
                    {section.heading}
                  </h2>
                  <p className="whitespace-pre-line leading-relaxed">
                    {section.content}
                  </p>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-[#626B75]">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {section.subsections && section.subsections.length > 0 && (
                    <div className="grid gap-4 pt-2">
                      {section.subsections.map((sub, subIdx) => (
                        <div
                          key={subIdx}
                          className="p-4 bg-[#FFFFFF] border border-[#DED8CE] rounded-xs"
                        >
                          <h3 className="text-base font-semibold text-[#14243A] mb-1">
                            {sub.title}
                          </h3>
                          <p className="text-sm text-[#626B75] font-light leading-relaxed">
                            {sub.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

            {post.keyTakeaways && post.keyTakeaways.length > 0 && (
              <div className="p-6 bg-[#FFFFFF] border-l-4 border-[#B8734E] border border-[#DED8CE] rounded-xs space-y-3 mt-8">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#B8734E]">
                  Key Takeaways
                </h3>
                <ul className="space-y-2 text-sm text-[#626B75]">
                  {post.keyTakeaways.map((item, kIdx) => (
                    <li key={kIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#B8734E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Tags */}
          <div className="pt-8 border-t border-[#DED8CE] flex flex-wrap items-center gap-2">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#626B75] mr-2 flex items-center gap-1">
              <Tag className="w-3.5 h-3.5 text-[#B8734E]" />
              <span>Topics:</span>
            </span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-[#EEEAE2] text-xs text-[#626B75] border border-[#DED8CE] rounded-xs"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Author Box */}
          <div className="p-6 bg-[#FFFFFF] border border-[#DED8CE] rounded-xs flex items-center gap-4 mt-8">
            <div className="w-12 h-12 rounded-full bg-[#EEEAE2] border border-[#B8734E]/40 flex items-center justify-center shrink-0">
              <User className="w-6 h-6 text-[#B8734E]" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-[#626B75]">Written by</p>
              <h3 className="text-base font-semibold text-[#14243A]">{post.author.name}</h3>
              <p className="text-xs text-[#626B75]">{post.author.role}</p>
            </div>
          </div>
        </div>
      </article>

      {/* Featured Products Referenced in This Guide */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-[#EEEAE2] border-b border-[#DED8CE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex items-end justify-between">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B8734E]">
                  Products in This Guide
                </span>
                <h2 className="text-2xl font-serif text-[#14243A] mt-1">
                  Featured Printing Products
                </h2>
              </div>
              <Link
                href="/products"
                className="text-xs font-semibold uppercase tracking-wider text-[#B8734E] hover:text-[#9A5C3C] transition-colors"
              >
                Browse All Products →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Articles */}
      {fallbackRelated.length > 0 && (
        <section className="py-20 bg-[#FAF8F3] border-b border-[#DED8CE]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B8734E]">
                Continue Reading
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-light font-serif text-[#14243A]">
                Related Educational Articles
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {fallbackRelated.map((rel) => (
                <div
                  key={rel.slug}
                  className="bg-[#FFFFFF] hover:bg-[#EEEAE2] p-6 border border-[#DED8CE] rounded-xs space-y-3 hover:border-[#B8734E] transition-all"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B8734E]">
                    {rel.category}
                  </span>
                  <h3 className="text-lg font-medium font-serif text-[#14243A] hover:text-[#B8734E] transition-colors leading-snug">
                    <Link href={`/blog/${rel.slug}`}>{rel.title}</Link>
                  </h3>
                  <p className="text-xs text-[#626B75] line-clamp-2 leading-relaxed font-light">
                    {rel.excerpt}
                  </p>
                  <Link
                    href={`/blog/${rel.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#14243A] hover:text-[#B8734E] pt-1"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  );
}
