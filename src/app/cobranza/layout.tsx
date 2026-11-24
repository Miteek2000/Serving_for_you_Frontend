import { CollectionsProvider } from "@/features/collections";

export default function CobranzaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <CollectionsProvider>{children}</CollectionsProvider>;
}