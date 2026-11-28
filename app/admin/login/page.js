import { Suspense } from "react";
import LoginForm from "../../../components/admin/LoginForm";

export const metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="adm-login-card">Loading…</div>}>
      <LoginForm />
    </Suspense>
  );
}
