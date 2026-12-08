export interface FlyArc {
  id: string;
  image: string;
  startX: number;
  startY: number;
  midX: number;
  midY: number;
  endX: number;
  endY: number;
  delay?: number;
}

/**
 * Computes fixed-viewport coordinates from a source element directly to the
 * visible Bag button in SiteHeader (mobile or desktop).
 */
export function buildFlyToHeaderBagArc(
  sourceEl: HTMLElement | null,
  image: string,
  id: string,
  delay = 0
): FlyArc | null {
  if (typeof window === "undefined" || !sourceEl) return null;

  const targets = Array.from(
    document.querySelectorAll<HTMLElement>('[data-bag-target="true"]')
  );
  const visibleTarget = targets.find((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  });

  if (!visibleTarget) return null;

  const srcRect = sourceEl.getBoundingClientRect();
  const bagRect = visibleTarget.getBoundingClientRect();

  const startX = srcRect.left + srcRect.width / 2 - 36;
  const startY = srcRect.top + srcRect.height / 2 - 44;
  const endX = bagRect.left + bagRect.width / 2 - 36;
  const endY = bagRect.top + bagRect.height / 2 - 44;

  return {
    id,
    image,
    startX,
    startY,
    midX: (startX + endX) / 2 - 20,
    midY: Math.min(startY, endY) - 40,
    endX,
    endY,
    delay,
  };
}
