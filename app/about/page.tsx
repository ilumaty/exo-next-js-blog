export default function AboutPage() {
    return (
        <div className="max-w-2xl">
            <h1 className="text-4xl font-bold mb-6">À propos</h1>
            <div className="prose prose-invert">
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                    NextBlog est un projet pédagogique construit lors d&apos;un cours Next.js.
                    Il illustre les principales fonctionnalités du framework : routing,
                    Server Components, API Routes et optimisations.
                </p>
                <p className="text-gray-300 leading-relaxed mb-6">
                    Ce projet utilise <strong className="text-white">Next.js 14</strong> avec
                    l&apos;App Router, <strong className="text-white">TypeScript</strong> et{' '}
                    <strong className="text-white">Tailwind CSS</strong>.
                </p>
                <div className="border border-gray-800 rounded-xl p-6 bg-gray-900/50">
                    <h2 className="text-xl font-bold mb-4">Stack technique</h2>
                    <ul className="space-y-2 text-gray-300">
                        {[
                            ['Framework', 'Next.js 14 — App Router'],
                            ['Langage', 'TypeScript'],
                            ['Styles', 'Tailwind CSS'],
                            ['Déploiement', 'Vercel'],
                        ].map(([k, v]) => (
                            <li key={k} className="flex gap-3">
                                <span className="text-gray-500 font-mono text-sm min-w-24">{k}</span>
                                <span>{v}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}