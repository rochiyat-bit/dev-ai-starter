import { notFound } from "next/navigation";
import { Smartphone, Server, Heart, Building2, Brain, Layers } from "lucide-react";
import { getArticlesByCategory, getAllCategories } from "@/lib/mdx";
import { ArticleCard } from "@/components/ArticleCard";

const categoryInfo: Record<string, { name: string; description: string; Icon: React.ComponentType<{ className?: string }> }> = {
  flutter: {
    name: "Flutter Development",
    description: "Tutorial lengkap Flutter untuk membangun aplikasi mobile modern",
    Icon: Smartphone,
  },
  nodejs: {
    name: "Node.js & Backend",
    description: "Tutorial backend development dengan Node.js, Express, dan teknologi modern",
    Icon: Server,
  },
  healthcare: {
    name: "Healthcare Tech",
    description: "Tutorial khusus untuk membangun aplikasi healthcare dan sistem informasi kesehatan",
    Icon: Heart,
  },
  "islamic-tech": {
    name: "Islamic Tech Apps",
    description: "Tutorial membangun aplikasi berbasis teknologi untuk kebutuhan Islami",
    Icon: Building2,
  },
  "ai-automation": {
    name: "AI & Automation",
    description: "Tutorial AI, machine learning, dan automation untuk developer",
    Icon: Brain,
  },
  fullstack: {
    name: "Full Stack Development",
    description: "Tutorial lengkap full stack development dari frontend hingga deployment",
    Icon: Layers,
  },
};

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const info = categoryInfo[category];

  if (!info) {
    return {
      title: "Category Not Found",
    };
  }

  return {
    title: `${info.name} - KodeLok`,
    description: info.description,
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const info = categoryInfo[category];

  if (!info) {
    notFound();
  }

  const articles = getArticlesByCategory(category);
  const { name, description, Icon } = info;

  return (
    <div className="bg-white dark:bg-slate-900">
      {/* Category Header */}
      <div className="border-b border-slate-200 bg-gradient-to-br from-primary/5 via-white to-secondary/5 dark:border-slate-800 dark:from-primary/10 dark:via-slate-900 dark:to-secondary/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-primary/10 p-4">
              <Icon className="h-12 w-12 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100">
                {name}
              </h1>
              <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
                {description}
              </p>
              <p className="mt-2 text-sm text-slate-500">
                {articles.length} {articles.length === 1 ? "tutorial" : "tutorial"} tersedia
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {articles.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border-2 border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
            <Icon className="mx-auto mb-4 h-12 w-12 text-slate-400" />
            <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
              Belum ada tutorial
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Tutorial untuk kategori {name} akan segera tersedia.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
