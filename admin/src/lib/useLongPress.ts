import { useCallback, useRef, useState } from 'react';

interface UseLongPressOptions {
  shouldPreventDefault?: boolean;
  delay?: number;
}

export function useLongPress(
  onLongPress: (e: React.PointerEvent | React.TouchEvent | React.MouseEvent) => void,
  onClick: (e: React.PointerEvent | React.TouchEvent | React.MouseEvent) => void,
  { shouldPreventDefault = true, delay = 500 }: UseLongPressOptions = {}
) {
  const [longPressTriggered, setLongPressTriggered] = useState(false);
  const timeout = useRef<NodeJS.Timeout | null>(null);
  const target = useRef<EventTarget | null>(null);

  const start = useCallback(
    (event: React.PointerEvent | React.TouchEvent | React.MouseEvent) => {
      if (shouldPreventDefault && event.target) {
        event.target.addEventListener('touchend', preventDefault, { passive: false });
        target.current = event.target;
      }
      timeout.current = setTimeout(() => {
        onLongPress(event);
        setLongPressTriggered(true);
      }, delay);
    },
    [onLongPress, delay, shouldPreventDefault]
  );

  const clear = useCallback(
    (event: React.PointerEvent | React.TouchEvent | React.MouseEvent, shouldTriggerClick = true) => {
      timeout.current && clearTimeout(timeout.current);
      shouldTriggerClick && !longPressTriggered && onClick(event);
      setLongPressTriggered(false);
      if (shouldPreventDefault && target.current) {
        target.current.removeEventListener('touchend', preventDefault);
      }
    },
    [onClick, longPressTriggered, shouldPreventDefault]
  );

  return {
    onPointerDown: (e: React.PointerEvent) => start(e),
    onPointerUp: (e: React.PointerEvent) => clear(e),
    onPointerLeave: (e: React.PointerEvent) => clear(e, false),
    onPointerMove: (e: React.PointerEvent) => clear(e, false), // cancel if they start scrolling
  };
}

const preventDefault = (event: Event) => {
  if (!('touches' in event)) return;
  
  // if length is > 1 it's a multi-touch
  if ((event as TouchEvent).touches.length < 2 && event.preventDefault) {
    event.preventDefault();
  }
};
