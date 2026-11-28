import { useEffect, useRef, useState } from 'react';

/**
 * A heading counts as "current" once it is in the top part of the window
 * (below the sticky header, roughly where the eye starts reading).
 */
const ACTIVE_OFFSET_PX = 200;
/** After a click, ignore the scroll that the jump itself causes. */
const CLICK_LOCK_MS = 400;

/**
 * Scroll-spy for a table of contents: the id of the last heading that has scrolled past the top.
 * At the very bottom of the page the last heading wins, since a short last section can never
 * reach the top. A clicked entry stays selected until the user scrolls again.
 */
export function useActiveHeading(ids: string[]) {
  const [activeId, setActiveId] = useState<string | null>(ids[0] ?? null);
  const lockedUntilRef = useRef<number>(0);
  const idsKey = ids.join('|');

  useEffect(() => {
    const headingIds = idsKey ? idsKey.split('|') : [];

    function update() {
      if (Date.now() < lockedUntilRef.current) return;

      let current = headingIds[0] ?? null;
      for (const id of headingIds) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= ACTIVE_OFFSET_PX) current = id;
      }
      const isAtBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActiveId(isAtBottom ? (headingIds.at(-1) ?? current) : current);
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [idsKey]);

  return {
    activeId,
    /** Mark an entry as selected right away (e.g. when its link is clicked). */
    selectHeading: (id: string) => {
      lockedUntilRef.current = Date.now() + CLICK_LOCK_MS;
      setActiveId(id);
    },
  };
}
