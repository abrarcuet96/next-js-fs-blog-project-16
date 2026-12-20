import Link from "next/link";
import LogoutButton from "@/components/auth/LogoutButton";
import SidebarNav from "@/components/layout/SidebarNav";

export const metadata = {
  title: "Dashboard",
  description: "Manage your blogs from your dashboard.",
};

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <aside className="hidden w-56 shrink-0 flex-col border-r border-zinc-200 bg-white md:flex dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex h-14 items-center border-b border-zinc-200 px-4 dark:border-zinc-800">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            Blog
          </Link>
        </div>
        <div className="flex-1 space-y-1 p-3">
          <SidebarNav />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-zinc-200 bg-white px-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-lg font-bold tracking-tight text-zinc-900 md:hidden dark:text-zinc-50"
            >
              Blog
            </Link>
            <span className="hidden text-sm font-medium text-zinc-500 md:inline dark:text-zinc-400">
              Dashboard
            </span>
            <Link
              href="/dashboard/blogs"
              className="text-sm font-medium text-zinc-600 md:hidden dark:text-zinc-400"
            >
              Blogs
            </Link>
          </div>
          <LogoutButton />
        </header>

        <main className="flex-1 px-4 py-8 md:px-8">{children}</main>
      </div>
    </div>
  );
}
