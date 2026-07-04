import Image from "next/image";
import clsx from "clsx";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={clsx("inline-flex items-center", className)}>
      <Image
        src="/brand/logo.png"
        alt="Daily Origins"
        width={500}
        height={195}
        priority
        className="h-9 w-auto rounded-lg"
      />
    </span>
  );
}
