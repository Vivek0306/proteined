import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getAdminMenu } from "@/lib/supabase/admin-menu";
import MenuManager from "@/components/admin/MenuManager";

export default async function AdminMenuPage() {
  const supabase = await createClient();

  // Check authentication
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  // Check admin authorization
  const { data: admin } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!admin) {
    redirect("/admin/login");
  }

  // Only admins reach this point
  const menu = await getAdminMenu();

  return (
    <main className="min-h-screen bg-[#f7f5f0] px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <MenuManager menu={menu} />
      </div>
    </main>
  );
}