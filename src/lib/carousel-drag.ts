interface DragHandlers {
  start(): void;
  move(distance: number): void;
  end(distance: number, cancelled: boolean): void;
}

export function movedToNextSlide(distance: number, step: number) {
  return step > 0 && Math.abs(distance) >= Math.min(40, step * 0.22);
}

export function bindCarouselDrag(element: HTMLElement, handlers: DragHandlers) {
  let drag: { pointerId: number; x: number } | undefined;

  element.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || !element.hasAttribute('data-draggable')) return;

    drag = { pointerId: event.pointerId, x: event.clientX };
    element.setPointerCapture(event.pointerId);
    handlers.start();
  });
  element.addEventListener('pointermove', event => {
    if (!drag || drag.pointerId !== event.pointerId) return;

    const distance = drag.x - event.clientX;
    if (!element.hasAttribute('data-dragging') && Math.abs(distance) < 5) return;

    element.setAttribute('data-dragging', '');
    handlers.move(distance);
  });

  function finish(event: PointerEvent) {
    if (!drag || drag.pointerId !== event.pointerId) return;

    const distance = drag.x - event.clientX;
    drag = undefined;
    if (element.hasAttribute('data-dragging')) {
      element.removeAttribute('data-dragging');
      handlers.end(distance, event.type !== 'pointerup');
    }
  }

  element.addEventListener('pointerup', finish);
  element.addEventListener('pointercancel', finish);
  element.addEventListener('lostpointercapture', finish);
}
