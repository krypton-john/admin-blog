import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold text-zinc-900">
          News
        </Link>
        <Link
          href="/admin"
          className="text-sm text-zinc-600 transition-colors hover:text-zinc-900"
        >
          Admin
        </Link>
      </div>
    </header>
  );
}
