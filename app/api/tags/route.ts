// app/api/tags/route.ts
import { db } from "@/lib/db";
import { projects } from "@/lib/schema";
import { NextResponse } from "next/server";

export const runtime = "edge";

export async function GET() {
    try {
        const allTagsResult = await db
            .select({ tags: projects.tags })
            .from(projects);

        const uniqueTags = [
            ...new Set(allTagsResult.flatMap((p) => p.tags || [])),
        ];

        return NextResponse.json({ tags: uniqueTags });
    } catch (error) {
        console.error("Failed to fetch tags:", error);
        return NextResponse.json(
            { error: "Failed to fetch tags" },
            { status: 500 }
        );
    }
}
