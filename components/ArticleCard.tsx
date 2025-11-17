import Link from "next/link";
import { Calendar, Clock, Tag } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { Article } from "@/lib/mdx";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const { frontmatter, readingTimeStats } = article;

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900 ${
        featured ? "md:flex-row" : ""
      }`}
    >
      {frontmatter.image && (
        <div
          className={`relative overflow-hidden bg-slate-100 dark:bg-slate-800 ${
            featured ? "md:w-1/3" : "h-48"
          }`}
        >
          <div className="flex h-full items-center justify-center p-8">
            <div className="text-center">
              <div className="mb-2 inline-block rounded-full bg-primary/10 p-3">
                <Tag className="h-8 w-8 text-primary" />
              </div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                {frontmatter.category}
              </p>
            </div>
          </div>
        </div>
      )}
      <div className={`flex flex-1 flex-col p-6 ${featured ? "md:w-2/3" : ""}`}>
        <div className="mb-2 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
          <span className="inline-block rounded-full bg-primary/10 px-2 py-1 text-primary">
            {frontmatter.category}
          </span>
          {frontmatter.difficulty && (
            <span
              className={`inline-block rounded-full px-2 py-1 ${
                frontmatter.difficulty === "beginner"
                  ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                  : frontmatter.difficulty === "intermediate"
                    ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                    : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
              }`}
            >
              {frontmatter.difficulty}
            </span>
          )}
        </div>

        <h3
          className={`mb-2 font-semibold text-slate-900 transition-colors group-hover:text-primary dark:text-slate-100 ${
            featured ? "text-2xl" : "text-xl"
          }`}
        >
          <Link href={`/blog/${frontmatter.category}/${frontmatter.slug}`}>
            {frontmatter.title}
          </Link>
        </h3>

        <p
          className={`mb-4 text-slate-600 dark:text-slate-400 ${
            featured ? "text-base" : "text-sm"
          }`}
        >
          {frontmatter.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-500">
          <div className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            <time dateTime={frontmatter.date}>{formatDate(frontmatter.date)}</time>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>{readingTimeStats.text}</span>
          </div>
        </div>

        {frontmatter.tags && frontmatter.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {frontmatter.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-block rounded bg-slate-100 px-2 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-400"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
