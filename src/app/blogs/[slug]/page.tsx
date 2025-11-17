"use client";

import { ThemeToggle } from "@/components/ThemeToggle";
import { AnimateIn } from "@/components/animations/AnimateIn";
import { getBlogBySlug, formatDate, getAllBlogSlugs } from "@/lib/blogs";
import { Calendar, Clock, Tag, ArrowLeft, User } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { remark } from 'remark';
import html from 'remark-html';
import remarkGfm from 'remark-gfm';

export default function BlogPostPage() {
    const params = useParams();
    const slug = params?.slug as string;
    const [content, setContent] = useState<string>('');
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    const post = getBlogBySlug(slug);

    useEffect(() => {
        if (!post) {
            setNotFound(true);
            setLoading(false);
            return;
        }

        const fetchMarkdown = async () => {
            try {
                const response = await fetch(`/blogs/${slug}.md`);
                if (!response.ok) {
                    throw new Error('Markdown file not found');
                }

                const markdown = await response.text();

                // Process markdown to HTML
                const processedContent = await remark()
                    .use(remarkGfm)
                    .use(html, { sanitize: false })
                    .process(markdown);

                setContent(processedContent.toString());
            } catch (error) {
                console.error('Error loading markdown:', error);
                setContent('<p>Error loading blog content. Please make sure the markdown file exists in <code>public/blogs/' + slug + '.md</code></p>');
            } finally {
                setLoading(false);
            }
        };

        fetchMarkdown();
    }, [slug, post]);

    if (loading) {
        return (
            <main className="text-zinc-900 dark:text-zinc-100 max-w-4xl mx-auto px-4 py-4 mt-16">
                <div className="flex justify-center items-center py-12">
                    <div className="text-zinc-500 dark:text-zinc-400">Loading...</div>
                </div>
            </main>
        );
    }

    if (notFound || !post) {
        return (
            <main className="text-zinc-900 dark:text-zinc-100 max-w-4xl mx-auto px-4 py-4 mt-16">
                <AnimateIn variant="fadeUp">
                    <div className="flex items-center justify-between mb-8">
                        <Link
                            href="/blogs"
                            className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Blog
                        </Link>
                        <ThemeToggle />
                    </div>
                    <div className="text-center py-12">
                        <h1 className="text-2xl font-medium mb-4">Post Not Found</h1>
                        <p className="text-zinc-500 dark:text-zinc-400 mb-6">
                            The blog post you're looking for doesn't exist.
                        </p>
                        <div className="text-sm text-zinc-400 dark:text-zinc-500 bg-zinc-50 dark:bg-zinc-800 rounded-lg p-4 max-w-md mx-auto mb-6">
                            <p className="font-medium mb-2">For developers:</p>
                            <p>Make sure you have added the blog configuration in <code className="bg-zinc-200 dark:bg-zinc-700 px-1 rounded">src/lib/blogs.ts</code> and created the markdown file <code className="bg-zinc-200 dark:bg-zinc-700 px-1 rounded">public/blogs/{slug}.md</code></p>
                        </div>
                        <Link
                            href="/blogs"
                            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Blog
                        </Link>
                    </div>
                </AnimateIn>
            </main>
        );
    }

    return (
        <main className="text-zinc-900 dark:text-zinc-100 max-w-4xl mx-auto px-4 py-4 mt-16">
            <AnimateIn variant="fadeUp">
                <div className="flex items-center justify-between mb-8">
                    <Link
                        href="/blogs"
                        className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Blog
                    </Link>
                    <ThemeToggle />
                </div>
            </AnimateIn>

            <article>
                <AnimateIn variant="fadeUp" delay={0.2}>
                    <header className="mb-8">
                        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
                            {post.title}
                        </h1>

                        <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400 mb-6">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1">
                                    <User className="w-4 h-4" />
                                    {post.author}
                                </div>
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

                        {post.tags && post.tags.length > 0 && (
                            <div className="flex items-center gap-2 flex-wrap mb-6">
                                <Tag className="w-4 h-4 text-zinc-400" />
                                {post.tags.map((tag, index) => (
                                    <span
                                        key={index}
                                        className="text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-3 py-1 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        <div className="h-px bg-gradient-to-r from-zinc-200 via-zinc-300 to-zinc-200 dark:from-zinc-700 dark:via-zinc-600 dark:to-zinc-700"></div>
                    </header>
                </AnimateIn>

                <AnimateIn variant="fadeUp" delay={0.4}>
                    <div
                        className="prose max-w-none"
                        dangerouslySetInnerHTML={{ __html: content }}
                    />
                </AnimateIn>
            </article>

            <AnimateIn variant="fadeUp" delay={0.6}>
                <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-700">
                    <div className="flex justify-center">
                        <Link
                            href="/blogs"
                            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to all posts
                        </Link>
                    </div>
                </div>
            </AnimateIn>

            <AnimateIn variant="fadeUp" delay={0.8}>
                <footer className="pt-8 mt-12 border-t border-zinc-200 dark:border-zinc-700 text-xs text-zinc-400 dark:text-zinc-500 flex justify-between items-center">
                    <div>Harsh Maniar</div>
                    <div>Built with Next.js</div>
                </footer>
            </AnimateIn>
        </main>
    );
}
