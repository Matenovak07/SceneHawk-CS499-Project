
"use client";

import {
  useEffect,
  useId,
  useRef,
  type ReactNode,
} from "react";
import { buttonClass, cx } from "@/components/ui";

/* ─── Loading states ─────────────────────────────────────── */

export function Skeleton({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cx(
        "animate-pulse rounded-lg bg-surface-3",
        className,
      )}
    />
  );
}

export function LoadingCard() {
  return (
    <div
      aria-label="Loading film information"
      aria-busy="true"
      className="rounded-[14px] border border-line bg-surface p-5 sm:p-6"
    >
      <div className="flex gap-4">
        <Skeleton className="h-8 w-8 shrink-0 rounded-full" />
        <div className="min-w-0 flex-1 space-y-3">
          <Skeleton className="h-6 w-3/5" />
          <Skeleton className="h-4 w-2/5" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
          <div className="flex gap-2 pt-2">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function LoadingList({
  count = 3,
}: {
  count?: number;
}) {
  return (
    <div
      aria-label="Loading results"
      aria-busy="true"
      className="space-y-3"
    >
      {Array.from({ length: Math.max(0, count) }, (_, index) => (
        <LoadingCard key={index} />
      ))}
    </div>
  );
}

/* ─── Empty states ───────────────────────────────────────── */

export function EmptyState({
  title,
  description,
  action,
  icon = "○",
  className,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <section
      aria-label={title}
      className={cx(
        "rounded-[14px] border border-dashed border-line-strong bg-surface/50 px-6 py-12 text-center",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-xl text-fg-faint"
      >
        {icon}
      </div>

      <h3 className="font-display text-xl">{title}</h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-fg-muted">
        {description}
      </p>

      {action && <div className="mt-6">{action}</div>}
    </section>
  );
}

/* ─── Error states ───────────────────────────────────────── */

export function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
  retryLabel = "Try again",
  className,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}) {
  return (
    <section
      role="alert"
      className={cx(
        "rounded-[14px] border border-warn-line bg-warn-bg p-5 sm:p-6",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-warn-line text-warn"
        >
          !
        </span>

        <div className="min-w-0 flex-1">
          <h3 className="font-medium text-fg">{title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-fg-muted">
            {message}
          </p>

          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className={`${buttonClass("secondary")} mt-4`}
            >
              {retryLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── Tooltips ───────────────────────────────────────────── */

export function Tooltip({
  content,
  children,
  position = "top",
}: {
  content: string;
  children: ReactNode;
  position?: "top" | "bottom";
}) {
  const id = useId();

  return (
    <span
      className="group relative inline-flex"
      aria-describedby={id}
    >
      {children}

      <span
        id={id}
        role="tooltip"
        className={cx(
          "pointer-events-none absolute left-1/2 z-50 w-max max-w-[240px] -translate-x-1/2 rounded-lg border border-line-strong bg-surface-3 px-3 py-2 text-xs leading-relaxed text-fg opacity-0 shadow-xl transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100",
          position === "top"
            ? "bottom-full mb-2"
            : "top-full mt-2",
        )}
      >
        {content}
      </span>
    </span>
  );
}

/* ─── Confirmation dialog ────────────────────────────────── */

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const dialog = dialogRef.current;
    const firstButton = dialog?.querySelector<HTMLElement>(
      "[data-autofocus]",
    );

    (firstButton ?? dialog)?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCancel();
      }

      if (event.key === "Tab" && dialog) {
        const elements = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'button:not(:disabled), [href], input:not(:disabled), [tabindex]:not([tabindex="-1"])',
          ),
        );

        if (!elements.length) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <div
        ref={dialogRef}
        role={destructive ? "alertdialog" : "dialog"}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        className="w-full max-w-md rounded-2xl border border-line-strong bg-surface p-6 shadow-2xl"
      >
        <h2 id={titleId} className="font-display text-2xl">
          {title}
        </h2>

        <p
          id={descriptionId}
          className="mt-3 text-sm leading-relaxed text-fg-muted"
        >
          {description}
        </p>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            data-autofocus
            onClick={onCancel}
            className={buttonClass("secondary")}
          >
            {cancelLabel}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className={cx(
              buttonClass("primary"),
              destructive && "border border-warn-line bg-warn-bg text-warn hover:bg-surface-3",
            )}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Status badges ──────────────────────────────────────── */

export function StatusBadge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "success" | "warning" | "error";
}) {
  const tones = {
    neutral: "border-line-strong text-fg-muted",
    success: "border-emerald-800 bg-emerald-950/30 text-emerald-300",
    warning: "border-warn-line bg-warn-bg text-warn",
    error: "border-red-900 bg-red-950/30 text-red-300",
  };

  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}
