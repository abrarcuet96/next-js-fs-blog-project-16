import { connectDB } from "@/lib/db";
import Blog from "@/lib/models/Blog";
import { verifySession } from "@/lib/dal";
import { createBlogSchema } from "@/lib/validations/blog";
import { toBlogDTO } from "@/lib/dto";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function GET(request) {
  try {
    const mine = request.nextUrl.searchParams.get("mine") === "true";
    const session = await verifySession();

    let filter = {};
    if (mine) {
      if (!session) {
        return errorResponse("Not authenticated", 401);
      }
      filter = { author: session.userId };
    }

    await connectDB();

    const blogs = await Blog.find(filter)
      .sort({ createdAt: -1 })
      .populate("author", "name")
      .populate("comments.comment_writer", "name");

    const viewerId = session?.userId ?? null;
    return successResponse({
      blogs: blogs.map((blog) => toBlogDTO(blog, viewerId)),
    });
  } catch (error) {
    console.error("[blogs/list]", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}

export async function POST(request) {
  try {
    const session = await verifySession();
    if (!session) {
      return errorResponse("Not authenticated", 401);
    }

    const body = await request.json();

    const parsed = createBlogSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(
        "Validation failed",
        400,
        parsed.error.flatten().fieldErrors,
      );
    }

    await connectDB();

    const blog = await Blog.create({ ...parsed.data, author: session.userId });
    await blog.populate("author", "name");

    return successResponse({ blog: toBlogDTO(blog, session.userId) }, 201);
  } catch (error) {
    console.error("[blogs/create]", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
