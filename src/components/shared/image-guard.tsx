"use client";

import { useEffect } from "react";

const PROTECTED = "img, picture, svg image, [data-protect]";

function isProtected(target: EventTarget | null) {
  return target instanceof Element && target.closest(PROTECTED) !== null;
}

/**
 * Deterrent only: stops the casual right-click "Save image" and drag-to-desktop
 * on photos. Text and links keep their normal context menu.
 */
export function ImageGuard() {
  useEffect(() => {
    const block = (e: Event) => {
      if (isProtected(e.target)) e.preventDefault();
    };
    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", block);
    };
  }, []);

  return null;
}
