import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminLoginForm from "../../../components/admin-login-form";
import {
  ADMIN_COOKIE_NAME,
  getAdminUsername,
  isUsingDefaultAdminCredentials,
  isValidAdminSession
} from "../../../lib/auth";

export default async function AdminLoginPage() {
  const cookieStore = await cookies();
  const sessionValue = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  if (isValidAdminSession(sessionValue)) {
    redirect("/admin");
  }

  return (
    <main className="detail-page">
      <div className="container stack-layout login-layout">
        <section className="section-heading split">
          <div>
            <p className="eyebrow">Admin</p>
            <h1>Secure dashboard access.</h1>
          </div>
          <div className="toolbar-actions">
            <Link href="/" className="ghost-button">
              Back to storefront
            </Link>
          </div>
        </section>

        <div className="login-hint history-card">
          <strong>Admin sign-in</strong>
          <small>Username: {getAdminUsername()}</small>
          <small>
            {isUsingDefaultAdminCredentials()
              ? "Default password is still active. Replace ADMIN_USERNAME, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET before deployment."
              : "Credentials are managed through environment variables."}
          </small>
        </div>

        <AdminLoginForm />
      </div>
    </main>
  );
}
