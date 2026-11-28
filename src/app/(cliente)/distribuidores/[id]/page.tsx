import { Suspense } from "react";
import { StorefrontSkeleton, StorefrontView } from "@/features/storefront";

type DistribuidorPageProps = { params: Promise<{ id: string }> };

async function StorefrontLoader({ params }: DistribuidorPageProps) {
  const { id } = await params;
  return <StorefrontView distributorId={id} />;
}

export default function DistribuidorPage({ params }: DistribuidorPageProps) {
  return (
    <Suspense fallback={<StorefrontSkeleton />}>
      <StorefrontLoader params={params} />
    </Suspense>
  );
}
