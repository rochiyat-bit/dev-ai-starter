import Link from "next/link";
import { Code2, Github, Twitter, Linkedin, Mail } from "lucide-react";

const footerNavigation = {
  kategori: [
    { name: "Flutter Development", href: "/kategori/flutter" },
    { name: "Node.js & Backend", href: "/kategori/nodejs" },
    { name: "Healthcare Tech", href: "/kategori/healthcare" },
    { name: "Islamic Tech Apps", href: "/kategori/islamic-tech" },
    { name: "AI & Automation", href: "/kategori/ai-automation" },
    { name: "Full Stack Development", href: "/kategori/fullstack" },
  ],
  tentang: [
    { name: "Tentang Kami", href: "/tentang" },
    { name: "Kontak", href: "/kontak" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
  social: [
    {
      name: "GitHub",
      href: "#",
      icon: Github,
    },
    {
      name: "Twitter",
      href: "#",
      icon: Twitter,
    },
    {
      name: "LinkedIn",
      href: "#",
      icon: Linkedin,
    },
    {
      name: "Email",
      href: "mailto:hello@kodelok.id",
      icon: Mail,
    },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Code2 className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900 dark:text-slate-100">
                KodeLok
              </span>
            </Link>
            <p className="text-base text-slate-600 dark:text-slate-400">
              Tutorial Programming Bahasa Indonesia untuk Developer Modern. Belajar Flutter,
              Node.js, Healthcare Tech, Islamic Tech Apps, AI, dan Full Stack Development.
            </p>
            <div className="flex space-x-6">
              {footerNavigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                  Kategori
                </h3>
                <ul role="list" className="mt-4 space-y-4">
                  {footerNavigation.kategori.slice(0, 3).map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-base text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                  Kategori
                </h3>
                <ul role="list" className="mt-4 space-y-4">
                  {footerNavigation.kategori.slice(3, 6).map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-base text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                  Tentang
                </h3>
                <ul role="list" className="mt-4 space-y-4">
                  {footerNavigation.tentang.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-base text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-200 pt-8 dark:border-slate-800">
          <p className="text-base text-slate-600 dark:text-slate-400 xl:text-center">
            &copy; {new Date().getFullYear()} KodeLok. Tutorial Programming Bahasa Indonesia. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
