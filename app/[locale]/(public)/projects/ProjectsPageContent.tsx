"use client";

import projectsContent from "@/app/[locale]/(public)/projects/page.content";
import { ProjectFilters } from "@/components/public/ProjectFilters";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pagination } from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { useIntlayer } from "next-intlayer";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const fetchProjects = async ({ queryKey }: any) => {
    const [_key, { page, tag, query }] = queryKey;
    const response = await fetch(
        `/api/projects?page=${page}&tag=${tag}&query=${query}`
    );
    if (!response.ok) {
        throw new Error("Network response was not ok");
    }
    return response.json();
};

export default function ProjectsPageContent({
    allTags,
    locale,
}: {
    allTags: string[];
    locale: "en" | "tr";
}) {
    const searchParams = useSearchParams();
    const content = useIntlayer(projectsContent.key);

    const page = Number(searchParams.get("page") || 1);
    const tag = searchParams.get("tag") || "";
    const query = searchParams.get("query") || "";

    const { data, isLoading, isError } = useQuery({
        queryKey: ["projects", { page, tag, query }],
        queryFn: fetchProjects,
        staleTime: 1000 * 60 * 5, // 5 minutes
    });

    if (isLoading) {
        return (
            <div className="container mx-auto py-10 px-4">
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
                        {content.pageTitle}
                    </h1>
                    <p className="mt-2 text-lg text-muted-foreground">
                        {content.pageDescription}
                    </p>
                </div>
                <ProjectFilters allTags={allTags} />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                    {[...Array(6)].map((_, i) => (
                        <Skeleton key={i} className="h-64 w-full" />
                    ))}
                </div>
            </div>
        );
    }
    if (isError) {
        return <div>Error loading projects.</div>;
    }

    return (
        <div className="container mx-auto py-10 px-4">
            <div className="mb-8 text-center">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
                    {content.pageTitle}
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    {content.pageDescription}
                </p>
            </div>

            <ProjectFilters allTags={allTags} />

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[1vw] gap-y-[3vh]">
                {data.projects.map((project: any) => {
                    const title =
                        locale === "tr" ? project.title_tr : project.title_en;
                    const description =
                        locale === "tr"
                            ? project.description_tr
                            : project.description_en;

                    return (
                        <Link
                            href={`/projects/${project.slug}`}
                            key={project.id}
                            className="block"
                        >
                            <Card className="text-left h-full hover:border-primary transition-colors overflow-hidden">
                                {project.thumbnail_url && (
                                    <div className="relative w-full aspect-video">
                                        <Image
                                            src={project.thumbnail_url}
                                            alt={title}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                )}
                                <div className="p-6">
                                    <CardHeader className="p-0">
                                        <CardTitle>{title}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-0 pt-2">
                                        <p className="text-sm text-muted-foreground line-clamp-5">
                                            {description}
                                        </p>
                                    </CardContent>
                                </div>
                            </Card>
                        </Link>
                    );
                })}
                {data.projects.length === 0 && (
                    <div className="md:col-span-3 text-center text-muted-foreground py-16 border-2 border-dashed rounded-lg bg-muted/50">
                        {content.noProjects}
                    </div>
                )}
            </div>

            {data.totalPages > 1 && (
                <Pagination currentPage={page} totalPages={data.totalPages} />
            )}
        </div>
    );
}
