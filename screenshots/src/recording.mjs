/**
 * Records a walk through the app as an animated WebP. Chromium sends a frame whenever the screen
 * changes, with its time; the frames are laid on a steady timeline and identical ones merged, so a
 * pause costs one frame and the motion keeps the pace it had.
 */
import sharp from 'sharp';

const FRAME_MS = 40;
// No pause in a walk is longer, so a frame held longer is the browser stalling, not the person.
const MAX_HOLD_MS = 3000;
// How long the last frame stays before the animation starts over.
const END_PAUSE_MS = 1500;

/** Starts recording the page; the returned function stops it and writes the animation. */
export const startRecording = async (page, cdp) => {
  const frames = [];
  cdp.on('Page.screencastFrame', ({data, metadata, sessionId}) => {
    frames.push({data, at: metadata.timestamp * 1000});
    cdp.send('Page.screencastFrameAck', {sessionId}).catch(() => undefined);
  });
  const {width, height} = page.viewportSize();
  await cdp.send('Page.startScreencast', {format: 'jpeg', quality: 92, maxWidth: width * 2, maxHeight: height * 2});

  return async ({file, outWidth, quality}) => {
    await cdp.send('Page.stopScreencast');
    if (frames.length === 0) {
      throw new Error('The recording has no frames');
    }
    const timeline = onTimeline(frames);
    const images = await Promise.all(timeline.map(({frame}) =>
      sharp(Buffer.from(frame.data, 'base64')).resize({width: outWidth}).toBuffer()));
    await sharp(images, {join: {animated: true}})
        .webp({quality, effort: 6, loop: 0, delay: timeline.map(({duration}) => duration)})
        .toFile(file);
    return {frames: timeline.length, seconds: timeline.reduce((sum, {duration}) => sum + duration, 0) / 1000};
  };
};

// The frame on screen at each tick, with how long it stays there.
const onTimeline = (frames) => {
  const start = frames[0].at;
  const end = frames.at(-1).at;
  const timeline = [];
  let shown = 0;
  for (let tick = start; tick <= end; tick += FRAME_MS) {
    while (shown + 1 < frames.length && frames[shown + 1].at <= tick) {
      shown++;
    }
    const last = timeline.at(-1);
    if (last?.frame === frames[shown]) {
      last.duration = Math.min(last.duration + FRAME_MS, MAX_HOLD_MS);
    } else {
      timeline.push({frame: frames[shown], duration: FRAME_MS});
    }
  }
  timeline.at(-1).duration += END_PAUSE_MS;
  return timeline;
};

/**
 * Drags a finger across the screen and lifts it while still moving, so the page flings on like
 * it does under a real thumb.
 */
export const flick = async (page, cdp, [fromX, fromY], [toX, toY], durationMs) => {
  const steps = Math.max(2, Math.round(durationMs / 16));
  const point = (progress) => ({x: fromX + (toX - fromX) * progress, y: fromY + (toY - fromY) * progress});
  await cdp.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [point(0)]});
  for (let step = 1; step <= steps; step++) {
    await page.waitForTimeout(16);
    await cdp.send('Input.dispatchTouchEvent', {type: 'touchMove', touchPoints: [point(step / steps)]});
  }
  await cdp.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []});
};

/** Taps the middle of what the locator finds, holding the finger down as briefly as a person does. */
export const touch = async (page, cdp, locator) => {
  await locator.waitFor();
  const box = await locator.boundingBox();
  const point = {x: box.x + box.width / 2, y: box.y + box.height / 2};
  await cdp.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [point]});
  await page.waitForTimeout(110);
  await cdp.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []});
};

/** Draws a dot where the finger is, like Android's "Show taps" developer option. */
export const showTouches = (context) => context.addInitScript(() => {
  let dot;
  const follow = (event) => {
    const finger = event.touches[0] ?? event.changedTouches[0];
    dot.style.left = finger.clientX + 'px';
    dot.style.top = finger.clientY + 'px';
  };
  const options = {capture: true, passive: true};
  addEventListener('touchstart', (event) => {
    if (!dot) {
      dot = document.createElement('div');
      Object.assign(dot.style, {
        position: 'fixed', width: '40px', height: '40px', margin: '-20px 0 0 -20px', borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.4)', border: '2px solid rgba(255, 255, 255, 0.75)',
        pointerEvents: 'none', zIndex: '2147483647',
      });
      document.documentElement.appendChild(dot);
    }
    follow(event);
    dot.style.transition = 'none';
    dot.style.opacity = '1';
  }, options);
  addEventListener('touchmove', (event) => dot && follow(event), options);
  addEventListener('touchend', () => {
    dot.style.transition = 'opacity 250ms';
    dot.style.opacity = '0';
  }, options);
});
