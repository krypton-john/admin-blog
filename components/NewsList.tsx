import type { NewsItem } from "@/lib/db";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function NewsList({ items }: { items: NewsItem[] }) {
  if (items.length === 0) {
    return (
      <p className="py-12 text-center text-zinc-500">No news items yet.</p>
    );
  }

  return (
    <ul className="divide-y divide-zinc-200">
      {items.map((item) => (
        <li key={item.id} className="py-8 first:pt-0">
          <article>
            <time
              dateTime={item.updated_at}
              className="text-sm text-zinc-500"
            >
              {formatDate(item.updated_at)}
            </time>
            <h2 className="mt-1 text-xl font-semibold text-zinc-900">
              {item.title}
            </h2>
            <p className="mt-3 whitespace-pre-wrap leading-relaxed text-zinc-700">
              {item.content}
            </p>
          </article>
        </li>
      ))}
    </ul>
  );
}
