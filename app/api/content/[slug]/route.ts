// app/api/content/[slug]/route.ts
import { db } from "@/lib/db";
import { content } from "@/lib/schema";
import { NextResponse } from "next/server";

export const runtime = "edge";

export async function GET(
    _request: Request,
    { params }: { params: { slug: string } }
) {
    try {
        const slug = params.slug;

        const result = await db.query.content.findFirst({
            where: (table, { eq }) => eq(table.slug, slug),
        });

        if (!result) {
            return NextResponse.json(
                { error: "Content not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(result);
    } catch (error) {
        console.error("Failed to fetch content:", error);
        return NextResponse.json(
            { error: "Failed to fetch content" },
            { status: 500 }
        );
    }
}
