import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-32 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-[color,box-shadow,border-color] disabled:cursor-not-allowed disabled:opacity-50 resize-y",
        "focus-visible:border-[#00E5FF]/60 focus-visible:ring-2 focus-visible:ring-[#00E5FF]/20",
        "aria-invalid:border-red-400/60 aria-invalid:ring-2 aria-invalid:ring-red-400/20",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
