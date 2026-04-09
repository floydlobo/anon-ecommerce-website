import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminDashboard from "../../components/admin-dashboard";
import { ADMIN_COOKIE_NAME, isValidAdminSession } from "../../lib/auth";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const sessionValue = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  if (!isValidAdminSession(sessionValue)) {
    redirect("/admin/login");
  }

  return <AdminDashboard />;
}
