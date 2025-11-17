"use client";

import { ThemeToggle } from "@/components/ThemeToggle";
import { AnimateIn } from "@/components/animations/AnimateIn";
import { getPublishedBlogs, formatDate } from "@/lib/blogs";
import { Calendar, Clock, Tag, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function BlogsPage() {
    const posts = getPublishedBlogs();

    return (
        <main className="text-zinc-900 dark:text-zinc-100 max-w-4xl mx-auto px-4 py-4 mt-16">
            <AnimateIn variant="fadeUp">
                <section className="mb-12">
                    <AnimateIn variant="fadeUp" delay={0.2}>
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-4">
                                <Link
                                    href="/"
                                    className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                    Back to Portfolio
                                </Link>
                            </div>
                            <ThemeToggle />
                        </div>
                        <h1 className="text-3xl font-medium tracking-tight mb-4">Blog</h1>
                        <p className="text-lg text-zinc-600 dark:text-zinc-400">
                            Thoughts on development, technology, and building great products.
                        </p>
                    </AnimateIn>
                </section>
            </AnimateIn>

            {posts.length === 0 ? (
                <AnimateIn variant="fadeUp" delay={0.4}>
                    <div className="text-center py-12">
                        <h2 className="text-xl font-medium mb-4">No blog posts yet</h2>
                        <p className="text-zinc-500 dark:text-zinc-400 mb-6">
                            I'm working on some great content. Check back soon!
                        </p>
                        <div className="text-sm text-zinc-400 dark:text-zinc-500 bg-zinc-50 dark:bg-zinc-800 rounded-lg p-4 max-w-md mx-auto">
                            <p className="font-medium mb-2">For developers:</p>
                            <p>Add blog configurations to <code className="bg-zinc-200 dark:bg-zinc-700 px-1 rounded">src/lib/blogs.ts</code> and markdown files to <code className="bg-zinc-200 dark:bg-zinc-700 px-1 rounded">public/blogs/</code> folder.</p>
                        </div>
                    </div>
                </AnimateIn>
            ) : (
                <div className="space-y-8">
                    {posts.map((post, index) => (
                        <AnimateIn key={post.slug} variant="fadeUp" delay={0.4 + index * 0.1}>
                            <article className="group">
                                <Link href={`/blogs/${post.slug}`}>
                                    <div className="border border-zinc-200 dark:border-zinc-700 rounded-lg p-6 hover:border-zinc-300 dark:hover:border-zinc-600 transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg dark:hover:shadow-zinc-900/20">
                                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                                            <h2 className="text-xl font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                {post.title}
                                            </h2>
                                            <div className="flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400 shrink-0">
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="w-4 h-4" />
                                                    {formatDate(post.date)}
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Clock className="w-4 h-4" />
                                                    {post.readTime}
                                                </div>
                                            </div>
                                        </div>

                                        <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                                            {post.description}
                                        </p>

                                        {post.tags && post.tags.length > 0 && (
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <Tag className="w-4 h-4 text-zinc-400" />
                                                {post.tags.map((tag, tagIndex) => (
                                                    <span
                                                        key={tagIndex}
                                                        className="text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 py-1 rounded-full"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </Link>
                            </article>
                        </AnimateIn>
                    ))}
                </div>
            )}

            <AnimateIn variant="fadeUp" delay={0.8}>
                <footer className="pt-8 mt-12 border-t border-zinc-200 dark:border-zinc-700 text-xs text-zinc-400 dark:text-zinc-500 flex justify-between items-center">
                    <div>Harsh Maniar</div>
                    <div>Built with Next.js</div>
                </footer>
            </AnimateIn>
        </main>
    );
}
