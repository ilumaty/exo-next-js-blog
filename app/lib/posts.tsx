export interface Post {
    id: number
    slug: string
    title: string
    excerpt: string
    content: string
    author: string
    date: string
    readTime: string
    cover: string
    category: string
}

const posts: Post[] = [
    {
        id: 1,
        slug: 'introduction-nextjs',
        title: 'Introduction à Next.js 14',
        excerpt: 'Découvrez pourquoi Next.js est devenu le standard pour les applications React modernes.',
        content: `
# Introduction à Next.js 14

Next.js est un framework React qui apporte le rendu côté serveur, le routing fichiers et les optimisations automatiques.

## L'App Router

Depuis la version 13, Next.js utilise l'App Router basé sur les Server Components React. Chaque fichier \`page.tsx\` dans le dossier \`app/\` devient automatiquement une route.

## Server Components

Par défaut, tous les composants de l'App Router sont des Server Components. Ils s'exécutent sur le serveur et peuvent directement faire des appels async.

## Conclusion

Next.js simplifie énormément le développement d'applications React en production.
    `.trim(),
        author: 'Alice Martin',
        date: '2024-01-15',
        readTime: '5 min',
        cover: 'https://picsum.photos/seed/nextjs/800/400',
        category: 'Framework',
    },
    {
        id: 2,
        slug: 'server-components-expliques',
        title: 'Les Server Components expliqués',
        excerpt: 'Comprendre la différence entre Server et Client Components, et quand utiliser chacun.',
        content: `
# Les Server Components expliqués

Les React Server Components représentent un changement fondamental dans la façon dont on pense les applications React.

## Server Components

Ils s'exécutent sur le serveur. Avantages : accès direct aux données, zéro JS envoyé au client, meilleures performances.

## Client Components

Ils nécessitent \`'use client'\` en tête de fichier. Nécessaires pour l'interactivité, les hooks, et les événements browser.

## La règle d'or

Commencez toujours par un Server Component. Ajoutez \`'use client'\` uniquement si vous avez besoin d'interactivité.
    `.trim(),
        author: 'Bob Dupont',
        date: '2024-01-22',
        readTime: '7 min',
        cover: 'https://picsum.photos/seed/server/800/400',
        category: 'React',
    },
    {
        id: 3,
        slug: 'routing-app-router',
        title: 'Maîtriser l\'App Router',
        excerpt: 'Guide complet du système de routing basé sur les fichiers dans Next.js 13+.',
        content: `
# Maîtriser l'App Router

L'App Router de Next.js utilise une convention de fichiers pour définir les routes.

## Les fichiers spéciaux

- \`page.tsx\` : la page rendue pour cette route
- \`layout.tsx\` : enveloppe persistante entre navigations
- \`loading.tsx\` : état de chargement automatique
- \`error.tsx\` : gestion des erreurs
- \`not-found.tsx\` : page 404

## Routes dynamiques

Un dossier entre crochets comme \`[slug]\` capture un segment dynamique dans l'URL.

## Layouts imbriqués

Les layouts s'imbriquent automatiquement. Un layout enfant hérite et s'imbrique dans le layout parent.
    `.trim(),
        author: 'Claire Petit',
        date: '2024-02-05',
        readTime: '8 min',
        cover: 'https://picsum.photos/seed/router/800/400',
        category: 'Next.js',
    },
    {
        id: 4,
        slug: 'optimisation-images-next',
        title: 'Optimiser les images avec Next.js',
        excerpt: 'Le composant next/image pour des images automatiquement optimisées, lazy-loadées et responsives.',
        content: `
# Optimiser les images avec Next.js

Le composant \`next/image\` est l'une des fonctionnalités les plus appréciées de Next.js.

## Pourquoi next/image ?

Les images non optimisées sont souvent la principale cause de mauvaises performances. Next.js automatise tout :

- Redimensionnement automatique selon la taille d'écran
- Conversion en formats modernes (WebP, AVIF)
- Lazy loading natif
- Prévention du Cumulative Layout Shift (CLS)

## Images distantes

Pour les images hébergées ailleurs, déclarez le domaine dans \`next.config.ts\` via \`remotePatterns\`.

## Priority

Ajoutez \`priority\` sur l'image above-the-fold principale (LCP) pour améliorer le score Lighthouse.
    `.trim(),
        author: 'David Morel',
        date: '2024-02-12',
        readTime: '6 min',
        cover: 'https://picsum.photos/seed/images/800/400',
        category: 'Performance',
    },
    {
        id: 5,
        slug: 'deploiement-vercel',
        title: 'Déployer sur Vercel en 5 minutes',
        excerpt: 'De git push au déploiement production avec preview automatique par branche.',
        content: `
# Déployer sur Vercel en 5 minutes

Vercel est la plateforme créée par l'équipe de Next.js. Le déploiement y est trivial.

## Étapes

1. Pushez votre code sur GitHub
2. Créez un compte Vercel (gratuit)
3. Importez votre repo
4. Cliquez Deploy

C'est tout. Vercel détecte automatiquement Next.js et configure l'environnement.

## Preview deployments

Chaque Pull Request génère automatiquement un déploiement de preview avec une URL unique. Pratique pour review !

## Variables d'environnement

Gérez vos variables d'env directement dans le dashboard Vercel, accessibles instantanément.
    `.trim(),
        author: 'Emma Rousseau',
        date: '2024-02-20',
        readTime: '4 min',
        cover: 'https://picsum.photos/seed/vercel/800/400',
        category: 'DevOps',
    },
]

// ── Helpers ────────────────────────────────────────────────

export function getAllPosts(): Post[] {
    return posts.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    )
}

export function getPostBySlug(slug: string): Post | undefined {
    return posts.find((p) => p.slug === slug)
}

export function getRecentPosts(n = 3): Post[] {
    return getAllPosts().slice(0, n)
}

export function getAllSlugs(): string[] {
    return posts.map((p) => p.slug)
}