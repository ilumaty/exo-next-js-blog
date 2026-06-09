import { Metadata } from "next";
import { getAllPosts } from "../lib/posts";
import PostCard from "@/components/PostCard";

export const metadata: Metadata = {
    title: "Blog",
    description: "Tous nos articles",
};

export default function BlogPage() {
    const posts = getAllPosts();

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6">Blog</h1>

            <p className="text-gray-400 mb-8">
                {posts.length} {posts.length === 1 ? "article" : "articles"}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
}