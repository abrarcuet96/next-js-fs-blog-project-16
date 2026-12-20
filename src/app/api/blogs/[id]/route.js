import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Blog from "@/lib/models/Blog";
import { verifySession } from "@/lib/dal";
import { updateBlogSchema } from "@/lib/validations/blog";
import { toBlogDTO } from "@/lib/dto";
import { successResponse, errorResponse } from "@/lib/api-response";

function validateId(id) {
  if (!mongoose.isValidObjectId(id)) {
    return errorResponse("Invalid blog id", 400);
  }
  return null;
}

async function findOwnedBlog(id, userId) {
  const blog = await Blog.findById(id);
  if (!blog) {
    return { response: errorResponse("Blog not found", 404) };
  }
  if (blog.author.toString() !== userId) {
    return {
      response: errorResponse(
        "You are not allowed to modify this blog",
        403,
      ),
    };
  }
  return { blog };
}

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const idError = validateId(id);
    if (idError) return idError;

    const session = await verifySession();

    await connectDB();

    const blog = await Blog.findById(id)
      .populate("author", "name")
      .populate("comments.comment_writer", "name");
    if (!blog) {
      return errorResponse("Blog not found", 404);
    }

    return successResponse({
      blog: toBlogDTO(blog, session?.userId ?? null),
    });
  } catch (error) {
    console.error("[blogs/detail]", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}

export async function PATCH(request, { params }) {
  try {
    const session = await verifySession();
    if (!session) {
      return errorResponse("Not authenticated", 401);
    }

    const { id } = await params;

    const idError = validateId(id);
    if (idError) return idError;

    const body = await request.json();

    const parsed = updateBlogSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(
        "Validation failed",
        400,
        parsed.error.flatten().fieldErrors,
      );
    }

    const data = Object.fromEntries(
      Object.entries(parsed.data).filter(([, value]) => value !== undefined),
    );
    if (Object.keys(data).length === 0) {
      return errorResponse("Provide at least one field to update", 400);
    }

    await connectDB();

    const { blog, response } = await findOwnedBlog(id, session.userId);
    if (response) return response;

    Object.assign(blog, data);
    await blog.save();
    await blog.populate([
      { path: "author", select: "name" },
      { path: "comments.comment_writer", select: "name" },
    ]);

    return successResponse({ blog: toBlogDTO(blog, session.userId) });
  } catch (error) {
    console.error("[blogs/update]", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}

export async function DELETE(request, { params }) {
  try {
    const session = await verifySession();
    if (!session) {
      return errorResponse("Not authenticated", 401);
    }

    const { id } = await params;

    const idError = validateId(id);
    if (idError) return idError;

    await connectDB();

    const { blog, response } = await findOwnedBlog(id, session.userId);
    if (response) return response;

    await blog.deleteOne();

    return successResponse({ message: "Blog deleted successfully" });
  } catch (error) {
    console.error("[blogs/delete]", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
