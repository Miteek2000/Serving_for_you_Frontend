import { ModalBackdrop } from "@/shared/components/ModalBackdrop";

type DistributorConflictModalProps = {
  currentName: string;
  nextName: string;
  onKeep: () => void;
  onReplace: () => void;
};

export function DistributorConflictModal({ currentName, nextName, onKeep, onReplace }: DistributorConflictModalProps) {
  return (
    <ModalBackdrop className="bg-[rgba(57,46,44,0.4)] p-3 sm:p-6 backdrop-blur-[2px]">
      <div className="animate-modal-card motion-reduce:animate-none flex w-full max-w-[480px] flex-col overflow-clip rounded-lg bg-white shadow-[0px_20px_50px_0px_rgba(41,21,14,0.18)]">
        <div className="flex flex-col gap-2 p-6">
          <h2 className="text-[20px] font-semibold leading-7 tracking-[-0.2px] text-ink">
            Ya tienes una orden en curso
          </h2>
          <p className="text-[14px] leading-5 text-ink-muted">
            {`Cada pedido pertenece a un solo distribuidor. Tu orden actual es con ${currentName}. Si continúas con ${nextName}, se vaciará esa orden.`}
          </p>
        </div>
        <div className="flex items-center justify-between bg-surface-low px-6 py-4">
          <button
            type="button"
            onClick={onKeep}
            className="rounded-lg bg-surface-high px-6 py-[10px] text-[12px] font-semibold leading-4 tracking-[0.12px] text-ink transition-transform active:scale-[0.97]"
          >
            Mantener mi orden
          </button>
          <button
            type="button"
            onClick={onReplace}
            className="rounded-lg bg-brand px-6 py-[10px] text-[12px] font-semibold leading-4 tracking-[0.12px] text-white transition-transform active:scale-[0.97]"
          >
            Vaciar y continuar
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}
