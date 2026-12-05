"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

export interface PKNavButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  loadingText?: string;
  className?: string;
  onBeforeNavigate?: () => Promise<void> | void;
}

export function PKNavButton({
  href,
  children,
  icon,
  loadingText,
  className,
  onBeforeNavigate,
  disabled,
  onClick,
  ...props
}: PKNavButtonProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [, startTransition] = useTransition();

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    // 4. Prevent double taps / duplicate submissions while loading
    if (isLoading || disabled) {
      e.preventDefault();
      return;
    }

    if (onClick) {
      onClick(e);
      if (e.isDefaultPrevented()) return;
    }

    // 2. Show instant feedback on click: loading spinner & disabled state
    setIsLoading(true);

    try {
      if (onBeforeNavigate) {
        await onBeforeNavigate();
      }
    } catch (err) {
      console.error("[PKNavButton] onBeforeNavigate error:", err);
    }

    // 3. Navigate immediately with React transition
    startTransition(() => {
      router.push(href);
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isLoading || disabled}
      aria-busy={isLoading}
      aria-disabled={isLoading || disabled}
      className={cn(
        "relative transition-all active:scale-95 inline-flex items-center justify-center gap-2",
        isLoading && "opacity-80 cursor-wait pointer-events-none",
        className
      )}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-current shrink-0" />
          <span>{loadingText || "Loading..."}</span>
        </>
      ) : (
        <>
          {icon}
          {children}
        </>
      )}
    </button>
  );
}
