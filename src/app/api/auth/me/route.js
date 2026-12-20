import { getCurrentUser } from "@/lib/dal";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return errorResponse("Not authenticated", 401);
    }

    return successResponse({ user });
  } catch (error) {
    // Let Next.js abort prerendering cleanly instead of logging it as a failure.
    if (error?.digest === "HANGING_PROMISE_REJECTION") {
      throw error;
    }

    console.error("[auth/me]", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
