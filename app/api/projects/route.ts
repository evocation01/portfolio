// app/api/projects/route.ts
import { db } from "@/lib/db";
import { projects } from "@/lib/schema";
import { and, count, desc, ilike, or, sql } from "drizzle-orm";
import { NextResponse } from "next/server";

export const runtime = "edge"; // Use Edge runtime for best performance
export const revalidate = 3600; // Cache this route for 1 hour

const PROJECTS_PER_PAGE = 6;

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const page = Number(searchParams.get("page") || "1");
    const tag = searchParams.get("tag") || "";
    const query = searchParams.get("query") || "";
    const offset = (page - 1) * PROJECTS_PER_PAGE;

    const whereClauses = [];
    if (tag) {
        whereClauses.push(sql`${tag} = ANY(projects.tags)`);
    }
    if (query) {
        const searchTerm = `%${query}%`;
        whereClauses.push(
            or(
                ilike(projects.title_en, searchTerm),
                ilike(projects.title_tr, searchTerm),
                ilike(projects.description_en, searchTerm),
                ilike(projects.description_tr, searchTerm)
            )!
        );
    }

    const where = whereClauses.length > 0 ? and(...whereClauses) : undefined;

    try {
        const [filteredProjects, total] = await Promise.all([
            db.query.projects.findMany({
                where,
                orderBy: [desc(projects.createdAt)],
                limit: PROJECTS_PER_PAGE,
                offset,
            }),
            db.select({ count: count() }).from(projects).where(where),
        ]);

        const totalPages = Math.ceil(total[0].count / PROJECTS_PER_PAGE);

        return NextResponse.json({
            projects: filteredProjects,
            totalPages,
            currentPage: page,
        });
    } catch (error) {
        console.error("Failed to fetch projects:", error);
        return NextResponse.json(
            { error: "Failed to fetch projects" },
            { status: 500 }
        );
    }
}
