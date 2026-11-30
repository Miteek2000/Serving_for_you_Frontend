import { PageHeader } from "@/shared/components/PageHeader";
import { AdminShell } from "@/shared/layout/AdminShell";
import { PayoutBrowser } from "./PayoutBrowser";

export function PayoutView() {
  return (
    <AdminShell active="cobro">
      <main className="flex min-h-[800px] w-full flex-col items-start bg-surface px-4 pb-6 pt-[64px] sm:px-6">
        <div className="flex w-full flex-col items-start gap-7">
          <PageHeader
            title="Datos de Cobro"
            description="Cuenta bancaria donde tus clientes depositan anticipos y liquidaciones."
          />
          <PayoutBrowser />
        </div>
      </main>
    </AdminShell>
  );
}
