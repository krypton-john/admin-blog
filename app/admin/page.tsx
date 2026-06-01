import { auth, signOut } from "@/auth";
import { getNewsItems } from "@/lib/db";
import AdminPanel from "@/components/AdminPanel";
import SignInButton from "@/components/SignInButton";

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await auth();
  const { error } = await searchParams;

  if (!session?.user) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-10">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
          Admin
        </h1>
        <p className="mt-2 text-zinc-600">
          Sign in with Google to manage news items.
        </p>
        {error === "AccessDenied" && (
          <p className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
            Access denied. Only authorised accounts can sign in.
          </p>
        )}
        <div className="mt-8">
          <SignInButton />
        </div>
      </main>
    );
  }

  const items = await getNewsItems();

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
            Admin
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Signed in as {session.user.email}
          </p>
        </div>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/admin" });
          }}
        >
          <button
            type="submit"
            className="text-sm text-zinc-600 transition-colors hover:text-zinc-900"
          >
            Sign out
          </button>
        </form>
      </div>
      <div className="mt-10">
        <AdminPanel initialItems={items} />
      </div>
    </main>
  );
}
