import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

const contentDirectory = path.join(process.cwd(), "content");

export interface ArticleFrontmatter {
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  author: string;
  readingTime: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  featured: boolean;
  image: string;
  slug: string;
}

export interface Article {
  frontmatter: ArticleFrontmatter;
  content: string;
  slug: string;
  readingTimeStats: {
    text: string;
    minutes: number;
    time: number;
    words: number;
  };
}

export interface TableOfContentsItem {
  id: string;
  title: string;
  level: number;
}

/**
 * Get all articles from a specific category
 */
export function getArticlesByCategory(category: string): Article[] {
  const categoryPath = path.join(contentDirectory, category);

  if (!fs.existsSync(categoryPath)) {
    return [];
  }

  const files = fs.readdirSync(categoryPath).filter((file) => file.endsWith(".mdx"));

  const articles = files.map((filename) => {
    const filePath = path.join(categoryPath, filename);
    const fileContents = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(fileContents);
    const slug = filename.replace(".mdx", "");
    const stats = readingTime(content);

    return {
      frontmatter: {
        ...data,
        slug,
        category,
      } as ArticleFrontmatter,
      content,
      slug,
      readingTimeStats: stats,
    };
  });

  return articles.sort((a, b) => {
    return new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime();
  });
}

/**
 * Get all articles from all categories
 */
export function getAllArticles(): Article[] {
  const categories = fs.readdirSync(contentDirectory).filter((item) => {
    const itemPath = path.join(contentDirectory, item);
    return fs.statSync(itemPath).isDirectory();
  });

  const allArticles: Article[] = [];

  categories.forEach((category) => {
    const categoryArticles = getArticlesByCategory(category);
    allArticles.push(...categoryArticles);
  });

  return allArticles.sort((a, b) => {
    return new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime();
  });
}

/**
 * Get a single article by category and slug
 */
export function getArticleBySlug(category: string, slug: string): Article | null {
  try {
    const filePath = path.join(contentDirectory, category, `${slug}.mdx`);
    const fileContents = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(fileContents);
    const stats = readingTime(content);

    return {
      frontmatter: {
        ...data,
        slug,
        category,
      } as ArticleFrontmatter,
      content,
      slug,
      readingTimeStats: stats,
    };
  } catch (error) {
    return null;
  }
}

/**
 * Get featured articles
 */
export function getFeaturedArticles(limit: number = 6): Article[] {
  const allArticles = getAllArticles();
  return allArticles.filter((article) => article.frontmatter.featured).slice(0, limit);
}

/**
 * Get related articles based on category and tags
 */
export function getRelatedArticles(
  category: string,
  tags: string[],
  currentSlug: string,
  limit: number = 3
): Article[] {
  const categoryArticles = getArticlesByCategory(category);

  const relatedArticles = categoryArticles
    .filter((article) => article.slug !== currentSlug)
    .map((article) => {
      const commonTags = article.frontmatter.tags.filter((tag) => tags.includes(tag));
      return {
        ...article,
        relevanceScore: commonTags.length,
      };
    })
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, limit);

  return relatedArticles;
}

/**
 * Generate table of contents from markdown content
 */
export function generateTableOfContents(content: string): TableOfContentsItem[] {
  const headingRegex = /^(#{1,3})\s+(.+)$/gm;
  const toc: TableOfContentsItem[] = [];
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const title = match[2].trim();
    const id = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");

    toc.push({
      id,
      title,
      level,
    });
  }

  return toc;
}

/**
 * Get all categories with article counts
 */
export function getAllCategories(): { name: string; slug: string; count: number; description: string }[] {
  const categoryDescriptions: Record<string, { name: string; description: string }> = {
    flutter: {
      name: "Flutter Development",
      description: "Tutorial lengkap Flutter untuk membangun aplikasi mobile modern",
    },
    nodejs: {
      name: "Node.js & Backend",
      description: "Tutorial backend development dengan Node.js, Express, dan teknologi modern",
    },
    healthcare: {
      name: "Healthcare Tech",
      description: "Tutorial khusus untuk membangun aplikasi healthcare dan sistem informasi kesehatan",
    },
    "islamic-tech": {
      name: "Islamic Tech Apps",
      description: "Tutorial membangun aplikasi berbasis teknologi untuk kebutuhan Islami",
    },
    "ai-automation": {
      name: "AI & Automation",
      description: "Tutorial AI, machine learning, dan automation untuk developer",
    },
    fullstack: {
      name: "Full Stack Development",
      description: "Tutorial lengkap full stack development dari frontend hingga deployment",
    },
  };

  const categories = fs.readdirSync(contentDirectory).filter((item) => {
    const itemPath = path.join(contentDirectory, item);
    return fs.statSync(itemPath).isDirectory();
  });

  return categories.map((category) => {
    const articles = getArticlesByCategory(category);
    const info = categoryDescriptions[category] || {
      name: category,
      description: "",
    };

    return {
      name: info.name,
      slug: category,
      count: articles.length,
      description: info.description,
    };
  });
}
