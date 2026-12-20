import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/lib/models/User";
import { registerSchema } from "@/lib/validations/auth";
import { createSession } from "@/lib/session";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function POST(request) {
  try {
    const body = await request.json();

    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(
        "Validation failed",
        400,
        parsed.error.flatten().fieldErrors,
      );
    }

    const { name, email, password } = parsed.data;

    await connectDB();

    const existingUser = await User.findOne({ email }).select("_id").lean();
    if (existingUser) {
      return errorResponse(
        "An account with this email already exists",
        409,
        { email: ["An account with this email already exists"] },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, password: hashedPassword });

    await createSession(user._id.toString());

    return successResponse(
      { user: { id: user._id.toString(), name: user.name, email: user.email } },
      201,
    );
  } catch (error) {
    if (error?.code === 11000) {
      return errorResponse(
        "An account with this email already exists",
        409,
        { email: ["An account with this email already exists"] },
      );
    }

    console.error("[auth/register]", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
