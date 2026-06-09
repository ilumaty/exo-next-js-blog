"use client";

import Link from "next/link"
import { usePathname } from "next/navigation"

const links = [
    { href: "/", label: "Home" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
];

export default function Header() {
    const pathname = usePathname();

    return (
        <header className="border-b border-amber-400 sticky top-0 bg-amber-950 z-50">
            <nav className="flex justify-between items-center max-w-4xl mx-auto p-4">
                <Link href="/" className="font-bold">
                    NextBlog
                </Link>

                <ul className="flex gap-4">
                    {links.map((link) => (
                        <li
                            key={link.href}
                            className={`hover:text-amber-400 ${
                                pathname === link.href ? "text-amber-400" : ""
                            }`}
                        >
                            <Link href={link.href}>{link.label}</Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}