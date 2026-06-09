import PostCard from '@/components/PostCard'
import { getRecentPosts } from '@/app/lib/posts'
import Link from 'next/link'

export default function HomePage() {
    // Server Component : appel direct, pas de fetch, pas de useEffect
    const recentPosts = getRecentPosts(3)

    return (
        <div>
            {/* Hero */}
      <section className="py-16 text-center border-b border-gray-800 mb-12">
        <h1 className="text-5xl font-bold mb-4">
          Bienvenue sur{' '}
          <span className="text-blue-500">Next-Test</span>
        </h1>
        <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-8">
          Articles sur Next.js, React et le développement web moderne.
        </p>
        <Link
          href="/blog"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Voir tous les articles
        </Link>
      </section>

{/* Articles récents */}
            <section>
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold">Articles récents</h2>
                    <Link href="/blog" className="text-blue-400 hover:text-blue-300 text-sm">
                        Voir tout →
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {recentPosts.map((post) => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>
            </section>
        </div>
    )
}