import { getMenu } from "@/lib/supabase/menu";

export default async function TestSupabase() {
  const menu = await getMenu();

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold">
        Supabase Menu Test
      </h1>

      <p className="mt-4">
        Total dishes: {menu.length}
      </p>

      <pre className="mt-6 whitespace-pre-wrap">
        {JSON.stringify(menu[0], null, 2)}
      </pre>
    </main>
  );
}