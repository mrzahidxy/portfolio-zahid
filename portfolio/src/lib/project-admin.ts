import { z } from "zod";
import Project from "@/models/Project";
import type { ProjectPayload } from "@/lib/project-types";
import cloudinary from "@/lib/cloudinary";
import { Readable } from "node:stream";

export const projectPayloadSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  description: z.string().trim().min(1, "Description is required"),
  summary: z.string().trim().max(180, "Summary must be 180 characters or fewer").optional().or(z.literal("")),
  highlights: z.string().optional().default(""),
  displayOrder: z.coerce.number().int().min(0, "Display order must be zero or greater").default(1000),
  technology: z.string().trim().min(1, "At least one technology is required"),
  githubLink: z.string().trim().url("GitHub URL is required"),
  liveLink: z.string().trim().url("Invalid live link URL").optional().or(z.literal("")),
});

const allowedImageTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);
const MAX_PROJECT_IMAGE_SIZE = 10 * 1024 * 1024;

export const createSlug = (title: string) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const parseTechnology = (technology: string) =>
  technology
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

export const projectDataFromPayload = (payload: ProjectPayload) => ({
  title: payload.title,
  slug: createSlug(payload.title),
  description: payload.description,
  summary: payload.summary || undefined,
  highlights: payload.highlights.split("\n").map((item) => item.trim()).filter(Boolean),
  displayOrder: payload.displayOrder,
  technology: parseTechnology(payload.technology),
  githubLink: payload.githubLink,
  liveLink: payload.liveLink || undefined,
});

export const isValidImageFile = (file: File) =>
  Boolean(
    file.name && file.size > 0 && file.size <= MAX_PROJECT_IMAGE_SIZE &&
    allowedImageTypes.has(file.type)
  );

const matchesImageType = (buffer: Buffer, mimeType: string) => {
  if (mimeType === "image/jpeg") return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  if (mimeType === "image/png") return buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (mimeType === "image/gif") return ["GIF87a", "GIF89a"].includes(buffer.subarray(0, 6).toString("ascii"));
  if (mimeType === "image/webp") return buffer.subarray(0, 4).toString("ascii") === "RIFF" && buffer.subarray(8, 12).toString("ascii") === "WEBP";
  return false;
};

const uploadImageBuffer = (buffer: Buffer, fileName: string) =>
  new Promise<import("cloudinary").UploadApiResponse>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({
      invalidate: true,
      resource_type: "image",
      filename_override: fileName,
      folder: "portfolio-images",
      use_filename: true,
      unique_filename: true,
    }, (error, result) => {
      if (error || !result) reject(error ?? new Error("Cloudinary returned no upload result."));
      else resolve(result);
    });
    Readable.from(buffer).pipe(stream);
  });

export const uploadProjectImage = async (file: File) => {
  if (!isValidImageFile(file)) {
    return { success: false as const, error: "Image must be JPEG, PNG, WebP, or GIF and no larger than 10 MB." };
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  if (!matchesImageType(buffer, file.type)) {
    return { success: false as const, error: "The uploaded file contents do not match its image type." };
  }

  try {
    const result = await uploadImageBuffer(buffer, file.name);
    return { success: true as const, imageUrl: result.secure_url, publicId: result.public_id };
  } catch (error) {
    console.error("Cloudinary project image upload failed:", error);
    return { success: false as const, error: "Image upload failed. Please try again." };
  }
};

export const deleteProjectImageAsset = async (publicId?: string) => {
  if (!publicId) return;
  await cloudinary.uploader.destroy(publicId, { resource_type: "image", invalidate: true });
};

export const findProjectByIdOrSlug = async (idOrSlug: string) => {
  const project = await Project.findById(idOrSlug).catch(() => null);
  if (project) return project;
  return Project.findOne({ slug: idOrSlug });
};
