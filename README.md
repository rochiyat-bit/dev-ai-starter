# KodeLok - Tutorial Programming Bahasa Indonesia

Platform tutorial programming modern berbahasa Indonesia untuk developer Indonesia. Dibangun dengan Next.js 14, MDX, dan Tailwind CSS.

## Features

- **Modern Stack**: Next.js 14 dengan App Router, TypeScript, dan Tailwind CSS
- **MDX Support**: Konten artikel dengan MDX untuk komponen interaktif
- **Syntax Highlighting**: Code blocks dengan syntax highlighting dan copy button
- **SEO Optimized**: Meta tags, Open Graph, dan structured data
- **Responsive Design**: Mobile-first design yang responsive
- **Dark Mode Ready**: Styling yang sudah siap untuk dark mode
- **6 Kategori Tutorial**:
  - Flutter Development
  - Node.js & Backend
  - Healthcare Tech
  - Islamic Tech Apps
  - AI & Automation
  - Full Stack Development

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Content**: MDX dengan next-mdx-remote
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd dev-ai-starter
```

2. Install dependencies

```bash
npm install
```

3. Run development server

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Content Management

### Adding New Articles

Create a new `.mdx` file in the appropriate category folder under `content/`:

```mdx
---
title: "Your Article Title"
description: "Article description for SEO"
date: "2025-01-15"
category: "flutter"
tags: ["flutter", "mobile", "tutorial"]
author: "Your Name"
readingTime: "15 min"
difficulty: "beginner"
featured: true
image: "/images/article-image.jpg"
---

Your article content here...
```

## Deployment to Vercel

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Vercel will auto-detect Next.js and deploy

Or use Vercel CLI:

```bash
npm install -g vercel
vercel
```

## License

MIT License

---

Made with ❤️ for Indonesian Developers

**KodeLok** - Tutorial Programming Bahasa Indonesia untuk Developer Modern
