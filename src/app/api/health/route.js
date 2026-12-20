import { connectDB } from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function GET() {
  try {
    await connectDB();
    return successResponse({ status: "ok", database: "connected" });
  } catch (error) {
    console.error("[health] Database connection failed:", error.message);
    return errorResponse("Database connection failed", 503);
  }
}
