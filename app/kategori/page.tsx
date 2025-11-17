import Link from "next/link";
import { ArrowRight, Code2, Smartphone, Server, Heart, Building2, Brain, Layers } from "lucide-react";
import { getAllCategories } from "@/lib/mdx";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  flutter: Smartphone,
  nodejs: Server,
  healthcare: Heart,
  "islamic-tech": Building2,
  "ai-automation": Brain,
  fullstack: Layers,
};

export const metadata = {
  title: "Kategori Tutorial - KodeLok",
  description: "Jelajahi berbagai kategori tutorial programming",
};

export default function KategoriPage() {
  const categories = getAllCategories();

  return (
    <div className="bg-white dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100">
            Kategori Tutorial
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Pilih kategori yang ingin kamu pelajari
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = categoryIcons[category.slug] || Code2;
            return (
              <Link
                key={category.slug}
                href={`/kategori/${category.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-6 inline-flex rounded-xl bg-primary/10 p-4 transition-transform group-hover:scale-110">
                  <Icon className="h-10 w-10 text-primary" />
                </div>
                <h2 className="mb-3 text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {category.name}
                </h2>
                <p className="mb-6 text-slate-600 dark:text-slate-400">
                  {category.description}
                </p>
                <div className="flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
                  <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {category.count} {category.count === 1 ? "artikel" : "artikel"}
                  </span>
                  <div className="flex items-center gap-1 text-primary">
                    <span className="text-sm font-medium">Lihat Tutorial</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
