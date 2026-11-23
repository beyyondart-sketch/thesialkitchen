"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { isExternal } from "@/config/site";
import { usePageTransition } from "@/components/providers/TransitionProvider";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string; children: ReactNode };

/**
 * Smart link: external URLs open in a new tab; internal routes play the
 * page-transition curtain; same-page hash links scroll smoothly.
 */
export function TLink({ href, children, onClick, ...rest }: Props) {
  const { navigate } = usePageTransition();
  const pathname = usePathname();

  if (isExternal(href) || href.startsWith("mailto:") || href.startsWith("tel:")) {
    const ext = isExternal(href);
    return (
      <a href={href} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const [path, hash] = href.split("#");
    const targetPath = path || pathname;
    if (targetPath === pathname) {
      if (hash) return; // let smooth-scroll handle in-page anchors
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
