import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSlugs, getPostBySlug } from "@/app/lib/posts";
import LikeButton from "@/components/LikeButton";

// SSG : génère les pages au build pour tous les slugs connus
export async function generateStaticParams() {
    const slugs = getAllSlugs();
    return slugs.map((slug) => ({ slug }));
}

// Metadata dynamique basée sur les données de l'article
export async function generateMetadata({
                                           params,
                                       }: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) return { title: "Article non trouvé" };
    return {
        title: post.title,
        description: post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            images: [post.cover],
        },
    };
}

export default async function ArticlePage({
                                              params,
                                          }: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    // Déclenche not-found.tsx si l'article n'existe pas
    if (!post) notFound();

    return (
        <article className="max-w-3xl mx-auto">
            {/* Navigation retour */}
            <Link
                href={`/blog`}
                className="text-gray-400 hover:text-white text-sm mb-8 inline-flex items-center gap-2 transition-colors"
            >
                ← Retour au blog
            </Link>

            {/* Header article */}
            <header className="mt-6 mb-8">
                <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-blue-400 bg-blue-400/10 px-2 py-1 rounded">
            {post.category}
          </span>
                    <span className="text-xs text-gray-500">
            {post.readTime} de lecture
          </span>
                </div>
                <h1 className="text-4xl font-bold text-white leading-tight mb-4">
                    {post.title}
                </h1>
                <p className="text-gray-400 text-lg mb-6">{post.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-gray-500 border-t border-gray-800 pt-4">
          <span>
            Par <strong className="text-white">{post.author}</strong>
          </span>
                    <span>
            {new Date(post.date).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "long",
                year: "numeric",
            })}
          </span>
                </div>
            </header>

            {/* Image de couverture */}
            <div className="relative h-64 md:h-80 rounded-xl overflow-hidden mb-10">
                <Image
                    src={post.cover}
                    alt={post.title}
                    fill
                    className="object-cover"
                    priority
                />
            </div>

            {/* Contenu Markdown (simplifié) */}
            <div className="text-gray-300 leading-relaxed space-y-4">
                {post.content.split("\n\n").map((paragraph, i) => {
                    if (paragraph.startsWith("# ")) {
                        return (
                            <h2 key={i} className="text-2xl font-bold text-white mt-8 mb-4">
                                {paragraph.replace("# ", "")}
                            </h2>
                        );
                    }
                    if (paragraph.startsWith("## ")) {
                        return (
                            <h3 key={i} className="text-xl font-bold text-white mt-6 mb-3">
                                {paragraph.replace("## ", "")}
                            </h3>
                        );
                    }
                    return <p key={i}>{paragraph}</p>;
                })}
            </div>

            {/* LikeButton — Client Component */}
            <div className="mt-12 pt-8 border-t border-gray-800">
                <LikeButton />
            </div>
        </article>
    );
}