import BASE_URL from '@/const/config';
import Image from 'next/image';
import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw'; // 👈 اینو اضافه کن
import type { Metadata } from 'next';
import toPersianDigits from '@/toPersianDigit';
import { openGraphImage } from '@/lib/utils';

export async function generateMetadata(
    { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
    const { id } = await params;

    const res = await fetch(`${BASE_URL}/rwagh/articles/${id}/`, { cache: 'no-cache' });
    const article = await res.json();

    return {
        title: article.title,
        description: article.excerpt || article.content.slice(0, 160),
        keywords: ['مقاله', 'فرهنگ', 'ادبیات', 'اجتماعی', 'رواق'],
        openGraph: {
            title: article.title,
            description: article.excerpt || article.content.slice(0, 160),
            url: `https://rwagh.ir/article/${id}`,
            siteName: 'رواق',
            images: article.cover
                ? [
                    {
                        url: article.cover,
                        width: 1024,
                        height: 731,
                        alt: article.title,
                    },
                ]
                : [openGraphImage],
            locale: 'fa_IR',
            type: 'article',
        },
        twitter: {
            card: 'summary_large_image',
            title: article.title,
            description: article.excerpt || article.content.slice(0, 160),
            images: article.cover ? [article.cover] : [openGraphImage],
        },
        robots: {
            index: true,
            follow: true,
        },
        alternates: { canonical: `https://rwagh.ir/article/${id}` },
        authors: article.author
            ? [{ name: `${article.author.first_name} ${article.author.last_name}` }]
            : [],
    };
}

// Page
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const res = await fetch(`${BASE_URL}/rwagh/articles/${id}/`, { cache: 'no-cache' });
    const article = await res.json();

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Article',
                        headline: article.title,
                        datePublished: article.created_at,
                        image: article.cover ? [article.cover] : [],
                        publisher: { '@type': 'Organization', name: 'رواق' }
                    })
                }}
            />
            <main
                dir="rtl"
                lang="fa"
                className="min-h-screen text-neutral-900 dark:text-neutral-100 transition-colors duration-300 md:my-5"
            >
                <div className="mx-auto max-w-3xl p-6">
                    {/* Header */}
                    {/* عنوان مقاله */}
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight text-gray-900 dark:text-gray-100 text-justify mb-4">
                        {article.title}
                    </h1>

                    {/* هدر مقاله */}
                    <header className="mb-10 py-4 border-gray-200 dark:border-gray-700 flex justify-between items-center gap-3 text-sm">
                        <div className="flex items-center text-neutral-600 dark:text-neutral-400">
                            {/* تاریخ انتشار */}
                            <span className="ml-2">منتشر شده در</span>
                            <time className="font-medium">
                                {new Date(article.created_at).toLocaleDateString('fa-IR')}
                            </time>
                        </div>
                        <div className=" px-3 py-1 rounded-full font-semibold text-xs">
                            {/* زمان مطالعه */}
                            مدت زمان خواندن: {toPersianDigits(article.minutes.toString())} دقیقه
                        </div>
                    </header>
                    {/* Cover */}
                    {article.cover && (
                        <div className="relative mb-8 overflow-hidden rounded-2xl shadow-lg dark:shadow-black/50 transition-shadow">
                            <Image
                                src={article.cover}
                                alt={article.title}
                                width={1024}
                                height={731}
                                className="h-auto w-full object-cover"
                                priority
                            />
                        </div>
                    )}

                    {/* Content (Markdown + HTML inside) */}
                    <article
                        className="prose prose-neutral max-w-none 
                            prose-headings:font-bold prose-headings:tracking-tight
                            prose-li:marker:text-neutral-400
                            prose-hr:my-6
                            prose-blockquote:border-s-4
                            prose-blockquote:border-neutral-300
                            prose-blockquote:text-neutral-700
                            dark:prose-invert
                            dark:prose-blockquote:border-neutral-600
                            dark:prose-blockquote:text-neutral-300
                            transition-colors duration-300"
                    >
                        <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            rehypePlugins={[rehypeRaw]} // 👈 این اضافه شد
                            components={{
                                a: ({ children, ...props }) => (
                                    <a
                                        {...props}
                                        className="text-blue-600 dark:text-blue-400 hover:underline"
                                    >
                                        {children}
                                    </a>
                                ),
                                img: ({ ...props }) => (
                                    <img
                                        alt="x"
                                        {...props}
                                        className="mx-auto my-6 rounded-xl shadow-lg max-h-[480px] w-auto transition-shadow"
                                    />
                                ),
                                code: ({ children, ...props }) => (
                                    <pre className="overflow-auto rounded-2xl bg-neutral-900 text-neutral-50 p-4 text-sm shadow-lg dark:bg-neutral-800 dark:text-neutral-50 transition-colors">
                                        <code {...props}>{children}</code>
                                    </pre>
                                ),
                                h1: ({ children }) => (
                                    <h1 className="text-3xl font-extrabold tracking-tight mt-6 mb-4">
                                        {children}
                                    </h1>
                                ),
                                h2: ({ children }) => (
                                    <h2 className="text-2xl font-bold tracking-tight mt-6 mb-3">
                                        {children}
                                    </h2>
                                ),
                                h3: ({ children }) => (
                                    <h3 className="text-xl font-semibold tracking-tight mt-4 mb-2">
                                        {children}
                                    </h3>
                                ),
                                h4: ({ children }) => (
                                    <h4 className="text-lg font-semibold tracking-tight mt-3 mb-2">
                                        {children}
                                    </h4>
                                ),
                                h5: ({ children }) => (
                                    <h5 className="text-base font-semibold tracking-tight mt-2 mb-1">
                                        {children}
                                    </h5>
                                ),
                                h6: ({ children }) => (
                                    <h6 className="text-sm font-semibold tracking-tight mt-2 mb-1">
                                        {children}
                                    </h6>
                                ),
                            }}
                        >
                            {article.content}
                        </ReactMarkdown>
                    </article>

                    {/* Footer / Meta */}
                    <footer className="mt-10 flex flex-col sm:flex-row sm:justify-between text-xs text-neutral-500 dark:text-neutral-400 gap-2 sm:gap-0">
                        <span>شناسه: #{article.id}</span>
                        <a
                            href="#"
                            className="underline underline-offset-4 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors"
                        >
                            گزارش مشکل در محتوا
                        </a>
                    </footer>
                </div>
            </main>
        </>
    );
}
