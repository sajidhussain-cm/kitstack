import PostList from "../../components/admin/PostList";

export const metadata = {
  title: "Admin — Posts",
  robots: { index: false, follow: false },
};

export default function AdminDashboardPage() {
  return <PostList />;
}
