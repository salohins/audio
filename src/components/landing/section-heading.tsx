import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  light?: boolean;
  icon?: LucideIcon;
};

export function SectionHeading({
  eyebrow,
  title,
  children,
  light = false,
  icon: Icon,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-3xl">
      <div className="mb-5">
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold ${
            light
              ? "border-white/15 bg-white/[0.07] text-white/85"
              : "border-slate-200 bg-white text-[#071a33] shadow-sm"
          }`}
        >
          {Icon ? (
            <Icon className="h-4 w-4" aria-hidden="true" />
          ) : null}
          {eyebrow}
        </span>
      </div>
      <h2
        className={`text-4xl font-semibold leading-[0.95] tracking-tight md:text-6xl ${
          light ? "text-white" : "text-[#071a33]"
        }`}
      >
        {title}
      </h2>
      {children ? (
        <div className={`mt-6 text-lg leading-8 ${light ? "text-white/70" : "text-slate-600"}`}>
          {children}
        </div>
      ) : null}
    </div>
  );
}
