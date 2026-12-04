import { NextResponse } from "next/server";
import { createLogger } from "@/lib/logger";
import dbConnect from "@/lib/dbConnect";
import { findProjectByIdOrSlug } from "@/lib/project-admin";

export const dynamic = "force-dynamic";
const log = createLogger({ context: "api/admin/projects/[id]/archive" });

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const connection = await dbConnect();
    if (!connection) {
      return NextResponse.json(
        { success: false, error: "Database is not configured." },
        { status: 500 }
      );
    }

    const project = await findProjectByIdOrSlug(id);

    if (!project) {
      return NextResponse.json(
        { success: false, error: "Project not found." },
        { status: 404 }
      );
    }

    project.isArchived = true;
    await project.save();

    return NextResponse.json(
      {
        success: true,
        data: project,
      },
      { status: 200 }
    );
  } catch (error) {
    log.error("Failed to archive project.", error);
    return NextResponse.json(
      { success: false, error: "Error archiving project." },
      { status: 500 }
    );
  }
}
