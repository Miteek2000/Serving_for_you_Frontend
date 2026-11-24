export function FieldMessage({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="w-full pt-1 text-[11px] font-semibold leading-[14px] text-[#ba1a1a]">
      {message}
    </p>
  );
}