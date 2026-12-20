import HomeBlogs from "@/components/blogs/HomeBlogs";
import PublicHeader from "@/components/layout/PublicHeader";

export const metadata = {
  title: "Home",
  description: "Read blogs from authors across the platform.",
};

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-zinc-950">
      <PublicHeader />

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Latest Blogs
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Explore stories and insights from authors across the platform.
          </p>
        </div>
        <HomeBlogs />
      </main>
    </div>
  );
}
