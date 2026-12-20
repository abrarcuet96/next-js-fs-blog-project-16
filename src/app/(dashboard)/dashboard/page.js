import { Suspense } from "react";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/dal";

export default function DashboardPage() {
  return (
    <Suspense fallback={null}>
      <DashboardRedirect />
    </Suspense>
  );
}

async function DashboardRedirect() {
  await requireUser();
  redirect("/dashboard/blogs");
}
