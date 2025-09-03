import BASE_URL from '@/const/config';
import formatDate from '@/lib/formatData';
import axios from 'axios';
import Image from 'next/image';
import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { NextSeo } from 'next-seo';
import Head from 'next/head';

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const res = await axios.get(`${BASE_URL}/rwagh/articles/${id}/`);
    const article = res.data;

    // ایجاد خلاصه کوتاه برای متا تگ‌ها
    const shortDescription = article.content.substring(0, 150);
    const canonicalUrl = `https://yourwebsite.com/articles/${id}`;

    return (
        <>
            <NextSeo
                title={article.title}
                description={shortDescription}
                canonical={canonicalUrl}
                openGraph={{
                    type: 'article',
                    url: canonicalUrl,
                    title: article.title,
                    description: shortDescription,
                    images: [
                        {
                            url: article.cover,
                            width: 1024,
                            height: 731,
                            alt: article.title,
                        },
                    ],
                    site_name: 'رواق',
                }}
                twitter={{
                    handle: '@handle',
                    site: '@site',
                    cardType: 'summary_large_image',
                }}
                additionalMetaTags={[
                    {
                        name: 'مقاله',
                        content: 'article, content, رواق', // می‌توانید کلمات کلیدی مقاله را اینجا اضافه کنید
                    },
                    {
                        name: 'author',
                        content: article.Author.first_name + article.Author.last_name, // نام نویسنده را اینجا اضافه کنید
                    },
                ]}
            />
            <Head>
                <meta name="description" content={shortDescription} />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <main dir="rtl" lang="fa" className="min-h-screen text-neutral-900 dark:text-neutral-100 transition-colors duration-300 md:my-5">
                <div className="mx-auto max-w-3xl p-6">
                    {/* Header */}
                    <header className="mb-8">
                        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">{article.title}</h1>
                        <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                            منتشر شده در {formatDate(article.created_at)}
                        </p>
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

                    {/* Content (Markdown) */}
                    <article className="prose prose-neutral max-w-none 
          prose-headings:font-bold prose-headings:tracking-tight
          prose-li:marker:text-neutral-400
          prose-hr:my-6
          prose-blockquote:border-s-4
          prose-blockquote:border-neutral-300
          prose-blockquote:text-neutral-700
          dark:prose-invert
          dark:prose-blockquote:border-neutral-600
          dark:prose-blockquote:text-neutral-300
          transition-colors duration-300
        ">
                        <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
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
                                    <h1 className="text-3xl font-extrabold tracking-tight mt-6 mb-4">{children}</h1>
                                ),
                                h2: ({ children }) => (
                                    <h2 className="text-2xl font-bold tracking-tight mt-6 mb-3">{children}</h2>
                                ),
                                h3: ({ children }) => (
                                    <h3 className="text-xl font-semibold tracking-tight mt-4 mb-2">{children}</h3>
                                ),
                                h4: ({ children }) => (
                                    <h4 className="text-lg font-semibold tracking-tight mt-3 mb-2">{children}</h4>
                                ),
                                h5: ({ children }) => (
                                    <h5 className="text-base font-semibold tracking-tight mt-2 mb-1">{children}</h5>
                                ),
                                h6: ({ children }) => (
                                    <h6 className="text-sm font-semibold tracking-tight mt-2 mb-1">{children}</h6>
                                ),
                            }}
                        >
                            {article.content}
                        </ReactMarkdown>

                    </article>

                    {/* Footer / Meta */}
                    <footer className="mt-10 flex flex-col sm:flex-row sm:justify-between text-xs text-neutral-500 dark:text-neutral-400 gap-2 sm:gap-0">
                        <span>شناسه: #{article.id}</span>
                        <a href="#" className="underline underline-offset-4 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors">
                            گزارش مشکل در محتوا
                        </a>
                    </footer>
                </div>
            </main>
        </>
    )
}