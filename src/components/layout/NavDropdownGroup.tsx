"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

// The dropdown closed by the last click. Kept outside React because going from the homepage
// to another page swaps the header, and the new one must stay closed under the pointer too.
let closedMenu: string | null = null;

interface NavDropdownGroupProps {
  /** Menu label, unique in the header. */
  name: string;
  children: ReactNode;
}

/**
 * Wrapper around one desktop menu item and its dropdown. CSS opens the dropdown on hover;
 * this closes it once a link inside is clicked, and lets it open again after the pointer
 * has moved away or the keyboard focus comes back.
 */
export function NavDropdownGroup({ name, children }: NavDropdownGroupProps) {
  const groupRef = useRef<HTMLDivElement>(null);
  const [isClosed, setIsClosed] = useState(() => closedMenu === name);

  const reopen = () => {
    if (closedMenu === name) closedMenu = null;
    setIsClosed(false);
  };

  const closeAfterLinkClick = (event: MouseEvent) => {
    if (!(event.target as Element).closest("a")) return;
    closedMenu = name;
    setIsClosed(true);
  };

  useEffect(() => {
    if (!isClosed) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (groupRef.current?.contains(event.target as Node)) return;
      if (closedMenu === name) closedMenu = null;
      setIsClosed(false);
    };

    document.addEventListener("pointermove", handlePointerMove);
    return () => document.removeEventListener("pointermove", handlePointerMove);
  }, [isClosed, name]);

  return (
    <div
      ref={groupRef}
      data-closed={isClosed || undefined}
      onClick={closeAfterLinkClick}
      onFocus={reopen}
      className="group flex items-center self-stretch"
    >
      {children}
    </div>
  );
}
