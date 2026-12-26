"use client";

import { AnchorHTMLAttributes, MouseEvent } from "react";
import Link, { LinkProps } from "next/link";
import { useStartLoading } from "@/context/LoadingContext";

type LoadingLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children: React.ReactNode;
  };

const leavesPage = (anchor: HTMLAnchorElement) =>
  anchor.origin === window.location.origin &&
  anchor.pathname + anchor.search !==
    window.location.pathname + window.location.search;

export default function LoadingLink({
  children,
  onClick,
  href,
  ...props
}: LoadingLinkProps) {
  const startLoading = useStartLoading();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const isModified = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
    const isNewTab = props.target === "_blank";

    if (!isModified && !isNewTab && leavesPage(e.currentTarget)) startLoading();

    onClick?.(e);
  };

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
