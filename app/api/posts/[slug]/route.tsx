import { getPostBySlug } from "@/app/lib/posts";
import { NextResponse } from "next/server";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ slug: string }> }
) {
    const { slug } = await params;

    const post = getPostBySlug(slug);

    if (!post) {
        return NextResponse.json(
            { error: "Article non trouvé" },
            { status: 404 }
        );
    }

    return NextResponse.json(post);
}