const PRIMARY_MOUSE_BUTTON = 0;

export function isModifiedClick(event: MouseEvent): boolean {
  return (
    event.button !== PRIMARY_MOUSE_BUTTON ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}
