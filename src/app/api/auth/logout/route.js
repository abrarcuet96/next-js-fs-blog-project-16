import { deleteSession } from "@/lib/session";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function POST() {
  try {
    await deleteSession();
    return successResponse({ message: "Logged out successfully" });
  } catch (error) {
    console.error("[auth/logout]", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
