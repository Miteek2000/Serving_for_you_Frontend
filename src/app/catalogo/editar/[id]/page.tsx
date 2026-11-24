import { Suspense } from "react";
import { CatalogView, EditProductModal } from "@/features/catalog";

type EditarProductoPageProps = {
  params: Promise<{ id: string }>;
};

async function EditProductModalLoader({ params }: EditarProductoPageProps) {
  const { id } = await params;
  return <EditProductModal productId={id} />;
}

export default function EditarProductoPage({ params }: EditarProductoPageProps) {
  return (
    <CatalogView>
      <Suspense fallback={null}>
        <EditProductModalLoader params={params} />
      </Suspense>
    </CatalogView>
  );
}