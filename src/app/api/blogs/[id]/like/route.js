import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Blog from "@/lib/models/Blog";
import { updateBlogLikeSchema } from "@/lib/validations/blog";
import { toBlogDTO } from "@/lib/dto";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return errorResponse("Invalid blog id", 400);
    }

    const body = await request.json();

    const parsed = updateBlogLikeSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(
        "Validation failed",
        400,
        parsed.error.flatten().fieldErrors,
      );
    }

    await connectDB();

    const blog = await Blog.findByIdAndUpdate(
      id,
      { is_liked: parsed.data.is_liked },
      { new: true },
    ).populate("author", "name");

    if (!blog) {
      return errorResponse("Blog not found", 404);
    }

    return successResponse({ blog: toBlogDTO(blog) });
  } catch (error) {
    console.error("[blogs/like]", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
