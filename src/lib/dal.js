import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/session";
import User from "@/lib/models/User";

export const verifySession = cache(async () => {
  const session = await getSession();
  if (!session?.userId) return null;
  return { isAuth: true, userId: session.userId };
});

export const getCurrentUser = cache(async () => {
  const session = await verifySession();
  if (!session) return null;

  await connectDB();
  const user = await User.findById(session.userId).select("name email");
  if (!user) return null;

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
  };
});

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}
