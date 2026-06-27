import logoUrl from "@/assets/nextgen-logo-web.png";

export function Logo({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <img
      src={logoUrl}
      alt="Next-Gen ERP Solutions"
      className={`object-contain ${className}`}
    />
  );
}
