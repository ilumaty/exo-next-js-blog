import Link from "next/link"; // Importe Link pour retourner vers une page

export default function NotFound() { // Composant affiché quand la page n'existe pas
    return (
        <main className="flex flex-col items-center justify-center min-h-[70vh] text-center">
            <h1 className="text-5xl font-bold mb-4">404</h1>

            <p className="text-gray-500 mb-6">
                Cette page n'existe pas.
            </p>

            <Link
                href="/"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
                Retour à l'accueil
            </Link>
        </main>
    );
}