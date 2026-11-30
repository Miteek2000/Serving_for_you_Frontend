import { ExternalLink } from "lucide-react";

type ProofLinkProps = { url?: string; label?: string };

export function ProofLink({ url, label = "Ver comprobante" }: ProofLinkProps) {
  if (!url || !url.startsWith("https://")) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-1 text-[12px] font-semibold leading-4 text-brand underline-offset-2 hover:underline"
    >
      <ExternalLink className="size-[12px]" strokeWidth={2} aria-hidden />
      {label}
    </a>
  );
}
