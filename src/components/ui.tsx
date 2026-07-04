import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import clsx from "clsx";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={clsx("mx-auto w-full max-w-6xl px-6 md:px-10", className)}>
      {children}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={clsx("py-20 md:py-28", className)}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-forest">
      {children}
    </span>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap";

const buttonVariants = {
  primary: "bg-ink text-cream hover:bg-black active:scale-[0.98]",
  dark: "bg-ink text-cream hover:bg-black active:scale-[0.98]",
  onDark: "bg-white text-ink hover:bg-white/90 active:scale-[0.98]",
  outline:
    "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-cream active:scale-[0.98]",
  ghost: "text-ink hover:bg-ink/5 active:scale-[0.98]",
};

export function Button({
  children,
  variant = "primary",
  className,
  href,
  ...props
}: {
  children: ReactNode;
  variant?: keyof typeof buttonVariants;
  className?: string;
  href?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = clsx(buttonBase, buttonVariants[variant], className);
  if (href) {
    return (
      <Link href={href} className={cls} onClick={props.onClick as never}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-medium text-ink-soft">
      {children}
    </span>
  );
}
