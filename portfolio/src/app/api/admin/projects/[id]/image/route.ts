import { NextResponse } from "next/server";
import { createLogger } from "@/lib/logger";
import dbConnect from "@/lib/dbConnect";
import { deleteProjectImageAsset, findProjectByIdOrSlug, uploadProjectImage } from "@/lib/project-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const log = createLogger({ context: "api/admin/projects/[id]/image" });

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  let uploadedPublicId: string | undefined;
  try {
    const { id } = await params;
    const connection = await dbConnect();
    if (!connection) {
      return NextResponse.json(
        { success: false, error: "Database is not configured." },
        { status: 500 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("img");

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { success: false, error: "Project image is required." },
        { status: 400 }
      );
    }

    const project = await findProjectByIdOrSlug(id);
    if (!project) {
      return NextResponse.json(
        { success: false, error: "Project not found." },
        { status: 404 }
      );
    }

    const upload = await uploadProjectImage(file);
    if (!upload.success) {
      return NextResponse.json(
        { success: false, error: upload.error },
        { status: 400 }
      );
    }
    uploadedPublicId = upload.publicId;

    const previousPublicId = project.imgPublicId;
    project.img = upload.imageUrl;
    project.imgPublicId = upload.publicId;
    await project.save();
    uploadedPublicId = undefined;
    if (previousPublicId && previousPublicId !== upload.publicId) {
      try {
        await deleteProjectImageAsset(previousPublicId);
      } catch (error) {
        log.error("Failed to remove replaced Cloudinary project image.", error);
      }
    }

    return NextResponse.json({ success: true, data: project }, { status: 200 });
  } catch (error) {
    if (uploadedPublicId) {
      try {
        await deleteProjectImageAsset(uploadedPublicId);
      } catch (cleanupError) {
        log.error("Failed to clean up image after project update failed.", cleanupError);
      }
    }
    log.error("Failed to upload project image.", error);
    return NextResponse.json(
      { success: false, error: "Error uploading project image." },
      { status: 500 }
    );
  }
}
