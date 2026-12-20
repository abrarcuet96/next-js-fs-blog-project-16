import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Blog from "@/lib/models/Blog";
import { verifySession } from "@/lib/dal";
import { updateBlogLikeSchema } from "@/lib/validations/blog";
import { toBlogDTO } from "@/lib/dto";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function PATCH(request, { params }) {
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

    const parsed = updateBlogLikeSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(
        "Validation failed",
        400,
        parsed.error.flatten().fieldErrors,
      );
    }

    await connectDB();

    const userId = new mongoose.Types.ObjectId(session.userId);
    const update = parsed.data.is_liked
      ? {
          $addToSet: { liked_by: userId },
          $pull: { disliked_by: userId },
        }
      : {
          $addToSet: { disliked_by: userId },
          $pull: { liked_by: userId },
        };

    const blog = await Blog.findByIdAndUpdate(id, update, { new: true })
      .populate("author", "name")
      .populate("comments.comment_writer", "name");

    if (!blog) {
      return errorResponse("Blog not found", 404);
    }

    return successResponse({ blog: toBlogDTO(blog, session.userId) });
  } catch (error) {
    console.error("[blogs/like]", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
