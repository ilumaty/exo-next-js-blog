import React from 'react'
import Link from "next/link"

export default function Footer() {
    return (
        <footer className="border-t border-amber-400 mt-12">
            <div className="max-w-4xl mx-auto p-4 flex justify-between items-center text-sm">
                <p>© 2026 Test-Next</p>

                <nav className="flex gap-4">
                    <Link href="/">Home</Link>
                    <Link href="/blog">Blog</Link>
                    <Link href="/about">About</Link>
                </nav>
            </div>
        </footer>
    );
}