import { throttleToAnimationFrame } from './animation-frame-throttle';

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

describe('throttleToAnimationFrame', () => {
  it('runs once per frame however often it is called', async () => {
    const callback = vi.fn();
    const throttled = throttleToAnimationFrame(callback);

    throttled();
    throttled();
    expect(callback).not.toHaveBeenCalled();

    await nextFrame();
    expect(callback).toHaveBeenCalledTimes(1);

    throttled();
    await nextFrame();
    expect(callback).toHaveBeenCalledTimes(2);
  });
});
