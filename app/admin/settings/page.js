import SettingsForm from "../../../components/admin/SettingsForm";

export const metadata = {
  title: "Admin — Site Settings",
  robots: { index: false, follow: false },
};

export default function AdminSettingsPage() {
  return <SettingsForm />;
}
