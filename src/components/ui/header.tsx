import * as React from "react";

import { cn } from "@/lib/utils";

const Header = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <header ref={ref} className={cn("flex items-center justify-between p-4", className)} {...props} />
  )
);
Header.displayName = "Header";

export { Header };
