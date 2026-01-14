import { db } from "@/config/db";
import { frameTable, projectTable } from "@/config/schema";
import { eq, desc } from "drizzle-orm";
import ViewCanvas from "./_components/ViewCanvas";
import RemixButton from "./_components/RemixButton";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface PageProps {
    params: Promise<{
        projectId: string;
    }>;
}

export default async function ViewProject({ params }: PageProps) {
    const { projectId } = await params;

    // Fetch Project
    const projects = await db.select().from(projectTable).where(eq(projectTable.projectId, projectId));
    if (!projects || projects.length === 0) {
        return <div className="p-10 text-center">Project not found</div>;
    }
    const project = projects[0];

    // Fetch Latest Frame
    // Assuming mostly 1 frame per project for now, or get latest
    const frames = await db
        .select()
        .from(frameTable)
        .where(eq(frameTable.projectId, projectId))
        //.orderBy(desc(frameTable.createdAt)) // If we had createdAt
        .limit(1);

    if (!frames || frames.length === 0) {
        return <div className="p-10 text-center">No content generated for this project yet.</div>;
    }

    const frame = frames[0];

    return (
        <div className="h-screen w-screen flex flex-col overflow-hidden bg-gray-50">
            {/* Minimal Header */}
            <div className="bg-white border-b py-3 px-6 flex justify-between items-center z-50 shadow-sm">
                <div className="flex items-center gap-2">
                    <span className="font-bold text-lg text-gray-800">{project.name || "Untitled Project"}</span>
                </div>
                <div className="flex gap-2">
                    <RemixButton projectId={projectId} />
                    <Link href="/">
                        <Button variant="outline" size="sm">Create Your Own With AI</Button>
                    </Link>
                </div>
            </div>

            {/* Canvas */}
            <div className="flex-1 w-full h-full overflow-hidden">
                <ViewCanvas generatedCode={frame.designCode || ""} />
            </div>
        </div>
    )
}
