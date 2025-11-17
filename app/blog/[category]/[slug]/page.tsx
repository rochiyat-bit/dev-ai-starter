import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, Clock, ChevronRight, User } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getArticleBySlug, getRelatedArticles, generateTableOfContents, getAllArticles } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";
import { TableOfContents } from "@/components/TableOfContents";
import { ShareButtons } from "@/components/ShareButtons";
import { ArticleCard } from "@/components/ArticleCard";
import { mdxComponents } from "@/components/MDXComponents";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import remarkGfm from "remark-gfm";

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({
    category: article.frontmatter.category,
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const article = getArticleBySlug(category, slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: `${article.frontmatter.title} - KodeLok`,
    description: article.frontmatter.description,
    keywords: article.frontmatter.tags,
    authors: [{ name: article.frontmatter.author }],
    openGraph: {
      title: article.frontmatter.title,
      description: article.frontmatter.description,
      type: "article",
      publishedTime: article.frontmatter.date,
      authors: [article.frontmatter.author],
      tags: article.frontmatter.tags,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const article = getArticleBySlug(category, slug);

  if (!article) {
    notFound();
  }

  const { frontmatter, content } = article;
  const toc = generateTableOfContents(content);
  const relatedArticles = getRelatedArticles(category, frontmatter.tags, slug);

  return (
    <div className="bg-white dark:bg-slate-900">
      {/* Breadcrumb */}
      <div className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm">
            <Link
              href="/"
              className="text-slate-600 transition-colors hover:text-primary dark:text-slate-400"
            >
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-slate-400" />
            <Link
              href="/blog"
              className="text-slate-600 transition-colors hover:text-primary dark:text-slate-400"
            >
              Blog
            </Link>
            <ChevronRight className="h-4 w-4 text-slate-400" />
            <Link
              href={`/kategori/${category}`}
              className="text-slate-600 transition-colors hover:text-primary dark:text-slate-400"
            >
              {frontmatter.category}
            </Link>
            <ChevronRight className="h-4 w-4 text-slate-400" />
            <span className="text-slate-900 dark:text-slate-100">{frontmatter.title}</span>
          </nav>
        </div>
      </div>

      {/* Article */}
      <article className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-[1fr_300px] lg:gap-12">
          {/* Main Content */}
          <div className="min-w-0">
            {/* Article Header */}
            <header className="mb-8">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  {frontmatter.category}
                </span>
                {frontmatter.difficulty && (
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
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

              <h1 className="mb-4 text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl">
                {frontmatter.title}
              </h1>

              <p className="mb-6 text-xl text-slate-600 dark:text-slate-400">
                {frontmatter.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{frontmatter.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <time dateTime={frontmatter.date}>{formatDate(frontmatter.date)}</time>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{article.readingTimeStats.text}</span>
                </div>
              </div>

              {frontmatter.tags && frontmatter.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {frontmatter.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-block rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </header>

            {/* Article Content */}
            <div className="prose prose-slate max-w-none dark:prose-invert prose-headings:scroll-mt-24 prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-code:rounded prose-code:bg-slate-100 prose-code:px-1 prose-code:py-0.5 prose-code:font-mono prose-code:text-sm prose-code:before:content-[''] prose-code:after:content-[''] dark:prose-code:bg-slate-800">
              <MDXRemote
                source={content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [rehypeSlug, rehypeAutolinkHeadings],
                  },
                }}
              />
            </div>

            {/* Share Buttons */}
            <div className="mt-12 border-t border-slate-200 pt-8 dark:border-slate-800">
              <ShareButtons
                url={`https://kodelok.id/blog/${category}/${slug}`}
                title={frontmatter.title}
                description={frontmatter.description}
              />
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <div className="mt-12 border-t border-slate-200 pt-12 dark:border-slate-800">
                <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-slate-100">
                  Artikel Terkait
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {relatedArticles.map((relatedArticle) => (
                    <ArticleCard key={relatedArticle.slug} article={relatedArticle} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents items={toc} />
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}
