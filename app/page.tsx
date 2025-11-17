import Link from "next/link";
import { ArrowRight, Code2, Smartphone, Server, Heart, Building2, Brain, Layers } from "lucide-react";
import { getAllArticles, getAllCategories } from "@/lib/mdx";
import { ArticleCard } from "@/components/ArticleCard";
import { Newsletter } from "@/components/Newsletter";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  flutter: Smartphone,
  nodejs: Server,
  healthcare: Heart,
  "islamic-tech": Building2,
  "ai-automation": Brain,
  fullstack: Layers,
};

export default function Home() {
  const allArticles = getAllArticles();
  const featuredArticles = allArticles.filter((article) => article.frontmatter.featured).slice(0, 6);
  const latestArticles = allArticles.slice(0, 6);
  const categories = getAllCategories();

  const displayArticles = featuredArticles.length > 0 ? featuredArticles : latestArticles;

  return (
    <div className="bg-white dark:bg-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-white to-secondary/5 dark:from-primary/10 dark:via-slate-900 dark:to-secondary/10">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
          <div className="text-center">
            <div className="mb-8 inline-flex rounded-full bg-primary/10 p-4">
              <Code2 className="h-12 w-12 text-primary" />
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl md:text-6xl">
              Tutorial Programming{" "}
              <span className="text-primary">Bahasa Indonesia</span>
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-600 dark:text-slate-400 sm:text-xl">
              Belajar Flutter, Node.js, Healthcare Tech, Islamic Tech Apps, AI & Automation,
              dan Full Stack Development dengan tutorial lengkap berbahasa Indonesia.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/blog"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3 text-base font-semibold text-white shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
              >
                Lihat Semua Tutorial
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/kategori"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-slate-300 bg-white px-8 py-3 text-base font-semibold text-slate-900 transition-all hover:border-primary hover:bg-primary/5 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-primary"
              >
                Jelajahi Kategori
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            Kategori Tutorial
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Pilih kategori yang ingin kamu pelajari
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = categoryIcons[category.slug] || Code2;
            return (
              <Link
                key={category.slug}
                href={`/kategori/${category.slug}`}
                className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 transition-transform group-hover:scale-110">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {category.name}
                </h3>
                <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">
                  {category.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">
                    {category.count} artikel
                  </span>
                  <ArrowRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured/Latest Articles */}
      <section className="bg-slate-50 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                {featuredArticles.length > 0 ? "Tutorial Pilihan" : "Tutorial Terbaru"}
              </h2>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                {featuredArticles.length > 0
                  ? "Tutorial terpilih untuk kamu"
                  : "Tutorial programming terbaru"}
              </p>
            </div>
            {allArticles.length > 6 && (
              <Link
                href="/blog"
                className="hidden items-center gap-1 text-primary hover:underline sm:flex"
              >
                Lihat Semua
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
          {displayArticles.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {displayArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border-2 border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
              <Code2 className="mx-auto mb-4 h-12 w-12 text-slate-400" />
              <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
                Belum ada artikel
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                Artikel tutorial akan segera tersedia. Stay tuned!
              </p>
            </div>
          )}
          {allArticles.length > 6 && (
            <div className="mt-8 text-center sm:hidden">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-primary hover:underline"
              >
                Lihat Semua Tutorial
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Newsletter />
      </section>

      {/* Stats Section */}
      <section className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-3">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary">{allArticles.length}+</div>
              <div className="mt-2 text-slate-600 dark:text-slate-400">
                Tutorial Berkualitas
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary">{categories.length}</div>
              <div className="mt-2 text-slate-600 dark:text-slate-400">
                Kategori Lengkap
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary">100%</div>
              <div className="mt-2 text-slate-600 dark:text-slate-400">
                Gratis & Open Source
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
