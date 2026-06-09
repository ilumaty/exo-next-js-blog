import type { Post } from "@/app/lib/posts"
import Image from "next/image"
import Link from "next/link"

export default function PostCard({ post }: { post: Post }) {
    return (
        <article className="overflow-hidden border border-amber-400 rounded-lg">
            <div className="relative h-48 mb-4">
                <Image
                    src={post.cover}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                />
            </div>

            <div className="p-6">
                <div className="mb-2 text-sm text-gray-500">
          <span className="text-sm text-blue-700 bg-blue-400/10 px-2 py-1 rounded-2xl">
            {post.category}
          </span>

                    <span className="text-sm text-gray-500 ml-2">
            {post.readTime} de lecture
          </span>
                </div>

                <h2 className="text-xl font-semibold">
                    {post.title}
                </h2>

                <p className="mt-2 text-gray-500">
                    {post.excerpt}
                </p>

                <div className="flex items-center mt-4">
          <span className="text-sm text-gray-500">
            {post.author} -{" "}
              {new Date(post.date).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
              })}
          </span>
                </div>

                <Link
                    href={`/blog/${post.slug}`}
                    className="inline-block mt-4 text-blue-500 hover:text-blue-400 font-medium"
                >
                    Lire la suite
                </Link>
            </div>
        </article>
    )
}