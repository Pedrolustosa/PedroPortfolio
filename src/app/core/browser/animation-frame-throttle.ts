export function throttleToAnimationFrame(callback: () => void): () => void {
  let pendingFrame: number | undefined;

  return () => {
    if (pendingFrame !== undefined) {
      return;
    }

    pendingFrame = requestAnimationFrame(() => {
      pendingFrame = undefined;
      callback();
    });
  };
}
