import { cn } from "../../lib/utils";

type LoadingIndicatorVariant = "page" | "section" | "inline";

interface LoadingIndicatorProps {
  variant?: LoadingIndicatorVariant;
  message?: string;
  className?: string;
}

function LoadingDots({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2", className)} aria-hidden="true">
      <span className="size-2.5 rounded-full bg-current animate-dot-bounce" />
      <span className="size-2.5 rounded-full bg-current animate-dot-bounce [animation-delay:150ms]" />
      <span className="size-2.5 rounded-full bg-current animate-dot-bounce [animation-delay:300ms]" />
    </span>
  );
}

/**
 * Shared Parkli loading UI.
 * - page: large logo, used by the full-screen overlay
 * - section: smaller logo, for a region of a page
 * - inline: dots + text only, for buttons and small spots (inherits text color)
 */
export function LoadingIndicator({ variant = "section", message = "Loading…", className }: LoadingIndicatorProps) {
  if (variant === "inline") {
    return (
      <span role="status" aria-live="polite" className={cn("inline-flex items-center justify-center gap-2", className)}>
        <LoadingDots className="gap-1 [&>span]:size-1.5" />
        <span>{message}</span>
      </span>
    );
  }

  const isPage = variant === "page";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={cn("flex flex-col items-center justify-center", isPage ? "gap-6" : "gap-4 py-10", className)}
    >
      <img
        src="/logo.png"
        alt="Parkli"
        className={cn(
          "max-w-none object-contain animate-logo-pulse",
          isPage ? "h-56 w-56" : "h-24 w-24",
        )}
      />
      <div className="flex flex-col items-center gap-4">
        <p className={cn("font-heading font-semibold text-text-main", isPage ? "text-lg" : "text-base")}>{message}</p>
        <LoadingDots className="text-primary" />
      </div>
    </div>
  );
}
