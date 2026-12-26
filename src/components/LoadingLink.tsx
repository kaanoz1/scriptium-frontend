"use client";

import { AnchorHTMLAttributes, MouseEvent } from "react";
import Link, { LinkProps } from "next/link";
import { useStartLoading } from "@/context/LoadingContext";

type LoadingLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children: React.ReactNode;
  };

export default function LoadingLink({
  children,
  onClick,
  href,
  prefetch = false,
  ...props
}: LoadingLinkProps) {
  const startLoading = useStartLoading();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const isModified = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
    const isNewTab = props.target === "_blank";

    if (!isModified && !isNewTab && e.button === 0)
      startLoading(e.currentTarget.getAttribute("href") ?? "");

    onClick?.(e);
  };

  return (
    <Link href={href} prefetch={prefetch} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
