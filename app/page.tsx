import { getNewsItems } from "@/lib/db";
import NewsList from "@/components/NewsList";

export const dynamic = "force-dynamic";

export default async function Home() {
  const items = await getNewsItems();

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
        Latest news
      </h1>
      <p className="mt-2 text-zinc-600">
        Updates sorted by most recently changed.
      </p>
      <div className="mt-8">
        <NewsList items={items} />
      </div>
    </main>
  );
}
