import type { ReactNode } from "react";

import { cn } from "../../lib/cn";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  download?: boolean | string;
  newTab?: boolean;
  className?: string;
}

export function Button({ href, children, variant = "primary", download, newTab, className }: ButtonProps) {
  return (
    <a
      href={href}
      download={download}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors",
        variant === "primary"
          ? "bg-azure text-white hover:bg-blue-500"
          : "border border-violet text-white hover:bg-violet/15",
        className,
      )}
    >
      {children}
    </a>
  );
}


// first change

// import type { ReactNode } from "react";

// import { cn } from "../../lib/cn";

// interface ButtonProps {
//   href: string;
//   children: ReactNode;
//   variant?: "primary" | "outline";
//   download?: boolean;
//   className?: string;
// }

// export function Button({ href, children, variant = "primary", download, className }: ButtonProps) {
//   return (
//     <a
//       href={href}
//       download={download}
//       className={cn(
//         "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors",
//         variant === "primary"
//           ? "bg-azure text-white hover:bg-blue-500"
//           : "border border-violet text-white hover:bg-violet/15",
//         className,
//       )}
//     >
//       {children}
//     </a>
//   );
// }
