import { useCallback, useState } from "react";

/**
 * Small helper for pages that need a single Popup_Customer instance.
 *
 *   const popup = usePopupCustomer();
 *   <button onClick={popup.open}>Open app</button>
 *   <Popup_Customer isOpen={popup.isOpen} onClose={popup.close} />
 */
export default function usePopupCustomer(initialOpen = false) {
  const [isOpen, setIsOpen] = useState(initialOpen);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((value) => !value), []);

  return { isOpen, open, close, toggle, setIsOpen };
}
