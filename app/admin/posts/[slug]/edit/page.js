import EditPostLoader from "../../../../../components/admin/EditPostLoader";

export const metadata = {
  title: "Admin — Edit post",
  robots: { index: false, follow: false },
};

export default function EditPostPage({ params }) {
  return <EditPostLoader slug={params.slug} />;
}
