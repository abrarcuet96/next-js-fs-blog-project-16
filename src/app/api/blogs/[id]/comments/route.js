import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Blog from "@/lib/models/Blog";
import { verifySession } from "@/lib/dal";
import { addBlogCommentSchema } from "@/lib/validations/blog";
import { toBlogDTO } from "@/lib/dto";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function POST(request, { params }) {
  try {
    const session = await verifySession();
    if (!session) {
      return errorResponse("Not authenticated", 401);
    }

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return errorResponse("Invalid blog id", 400);
    }

    const body = await request.json();

    const parsed = addBlogCommentSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(
        "Validation failed",
        400,
        parsed.error.flatten().fieldErrors,
      );
    }

    await connectDB();

    const blog = await Blog.findById(id);
    if (!blog) {
      return errorResponse("Blog not found", 404);
    }

    blog.comments.push({
      comment_body: parsed.data.comment_body,
      comment_writer: session.userId,
    });
    await blog.save();

    await blog.populate([
      { path: "author", select: "name" },
      { path: "comments.comment_writer", select: "name" },
    ]);

    return successResponse({ blog: toBlogDTO(blog, session.userId) }, 201);
  } catch (error) {
    console.error("[blogs/comments/create]", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
