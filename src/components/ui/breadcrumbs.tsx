"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type Crumb = {
  label: string;
  href?: string;
};

export function Breadcrumbs({
  items,
  className,
  ariaLabel = "Breadcrumb",
}: {
  items: Crumb[];
  className?: string;
  ariaLabel?: string;
}) {
  if (!items || items.length === 0) return null;
  return (
    <nav className={cn("flex items-center text-sm text-muted-foreground", className)} aria-label={ariaLabel}>
      <ol className="flex items-center gap-1">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1">
              {item.href && !isLast ? (
                <Link href={item.href} className="hover:text-primary transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className={cn(isLast ? "text-foreground" : "")}>{item.label}</span>
              )}
              {!isLast && <ChevronRight className="h-4 w-4 opacity-70" aria-hidden />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
