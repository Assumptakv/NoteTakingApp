import CategoryPageClient from "./CategoryPageClient";

export const instant = false;

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <CategoryPageClient id={id} />;
}
