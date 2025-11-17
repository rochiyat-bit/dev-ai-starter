import { getAllArticles } from "@/lib/mdx";
import { ArticleCard } from "@/components/ArticleCard";

export const metadata = {
  title: "Semua Tutorial - KodeLok",
  description: "Kumpulan tutorial programming Bahasa Indonesia",
};

export default function BlogPage() {
  const articles = getAllArticles();

  return (
    <div className="bg-white dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100">
            Semua Tutorial
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            {articles.length} tutorial programming tersedia
          </p>
        </div>

        {articles.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={`${article.frontmatter.category}-${article.slug}`} article={article} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border-2 border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
            <p className="text-slate-600 dark:text-slate-400">
              Belum ada artikel tersedia.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
