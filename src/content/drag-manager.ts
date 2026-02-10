export function initDrag(handle: HTMLElement, target: HTMLElement): void {
  let startX = 0;
  let startY = 0;
  let origLeft = 0;
  let origTop = 0;

  function onPointerDown(e: PointerEvent): void {
    e.preventDefault();
    startX = e.clientX;
    startY = e.clientY;
    origLeft = parseInt(target.style.left, 10) || 0;
    origTop = parseInt(target.style.top, 10) || 0;

    handle.setPointerCapture(e.pointerId);
    handle.addEventListener("pointermove", onPointerMove);
    handle.addEventListener("pointerup", onPointerUp);
  }

  function onPointerMove(e: PointerEvent): void {
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    target.style.left = `${origLeft + dx}px`;
    target.style.top = `${origTop + dy}px`;
  }

  function onPointerUp(e: PointerEvent): void {
    handle.releasePointerCapture(e.pointerId);
    handle.removeEventListener("pointermove", onPointerMove);
    handle.removeEventListener("pointerup", onPointerUp);
  }

  handle.addEventListener("pointerdown", onPointerDown);
}
