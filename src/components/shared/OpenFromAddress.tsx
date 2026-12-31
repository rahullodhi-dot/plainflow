"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

interface OpenFromAddressProps {
  /** Name in the address, e.g. "question" for /faq?question=erp. */
  param: string;
  /** Called with the id from the address. Wrap it in useCallback. */
  onOpen: (id: string) => void;
}

function AddressReader({ param, onOpen }: OpenFromAddressProps) {
  const id = useSearchParams().get(param);

  useEffect(() => {
    if (!id) return;
    onOpen(id);
    // Tidy the address, so clicking the same link again opens the item again
    window.history.replaceState(null, "", window.location.pathname);
  }, [id, onOpen]);

  return null;
}

/**
 * Lets a link open one item on a page, such as a question on /faq or a talk on /videos.
 * Used by the Resources menu. Draws nothing. The Suspense boundary keeps the rest of the
 * page prerendered, because the address is only known in the browser.
 */
export function OpenFromAddress(props: OpenFromAddressProps) {
  return (
    <Suspense fallback={null}>
      <AddressReader {...props} />
    </Suspense>
  );
}
