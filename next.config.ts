import type { NextConfig } from "next"; // Importe le type de configuration Next.js

const nextConfig: NextConfig = { // Crée la configuration Next.js
  images: { // Ouvre la configuration des images
    remotePatterns: [ // Liste les domaines d'images externes autorisés
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },
};

export default nextConfig; // Exporte la configuration