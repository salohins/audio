import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
  icon?: LucideIcon;
};

const variants = {
  primary:
    "bg-[#0057ff] text-white shadow-lg shadow-[#0057ff]/25 hover:-translate-y-0.5 hover:bg-[#0044ca] hover:shadow-xl hover:shadow-[#0057ff]/30 focus-visible:outline-[#ffd23f]",
  secondary:
    "border border-white/25 text-white hover:-translate-y-0.5 hover:border-white hover:bg-white/10 focus-visible:outline-[#ffd23f]",
  light:
    "bg-white text-[#0057ff] shadow-lg shadow-black/10 hover:-translate-y-0.5 hover:bg-slate-100 focus-visible:outline-white",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  icon: Icon = ArrowRight,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition duration-200 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${variants[variant]} ${className}`}
    >
      {children}
      <Icon className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}
