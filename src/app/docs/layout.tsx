import { Sidebar } from "@/components/sidebar";
import { getCategories } from "@/lib/content";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const categories = getCategories();
  return (
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <div className="flex gap-8">
        <Sidebar categories={categories} />
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </div>
  );
}
