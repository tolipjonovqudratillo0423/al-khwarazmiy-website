import React, { useEffect, useRef } from 'react';
import { useSiteSettings } from '../context/SiteSettingsContext';

const MOBILE_QUERY = '(max-width: 767px), (hover: none)';
const SURFACE_SELECTOR = [
  '.card-hover',
  'article',
  'button',
  '[role="button"]',
  '[class*="bg-white"][class*="rounded-xl"]',
  '[class*="bg-white"][class*="rounded-2xl"]',
  '[class*="bg-white"][class*="rounded-3xl"]'
].join(',');
const BURST_TARGET_SELECTOR = 'button, [role="button"], a[href][class*="rounded-"]';
const MOUSE_REPULSION_RADIUS = 95;
const SURFACE_FLAKE_RATIO = 0.27;
const MAX_SNOW_DEPTH = 5;
const FRAME_INTERVAL = 1000 / 45;
const FLAKE_COLORS = ['#94c5eb', '#7aa4c4', '#7FA7C6', '#d6eafa', '#eaf5ff'];
const BURST_COLORS = ['#527b9c', '#5f88a8', '#426b8d', '#7aa4c4'];

function createFlake(width, height, scrollY, startAnywhere = false) {
  const radius = Math.random() * 4.3 + 3.2;
  const speed = Math.random() * 1.05 + 1.15;

  return {
    x: Math.random() * width,
    y: startAnywhere ? scrollY + Math.random() * height : scrollY - radius,
    radius,
    speed,
    velocityX: 0,
    velocityY: speed,
    drift: Math.random() * 0.32 - 0.16,
    opacity: Math.random() * 0.35 + 0.55,
    angle: Math.random() * Math.PI * 2,
    rotation: (Math.random() * 0.024 + 0.006) * (Math.random() < 0.5 ? -1 : 1),
    phase: Math.random() * Math.PI * 2,
    pattern: Math.floor(Math.random() * 3),
    color: FLAKE_COLORS[Math.floor(Math.random() * FLAKE_COLORS.length)],
    landsOnSurfaces: Math.random() < SURFACE_FLAKE_RATIO
  };
}

function drawSnowflake(context, flake, screenY = flake.y, opacity = 1) {
  context.save();
  context.translate(flake.x, screenY);
  context.globalAlpha = flake.opacity * opacity;
  context.strokeStyle = flake.color;
  context.fillStyle = flake.color;
  context.lineWidth = Math.max(0.9, flake.radius * 0.16);
  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.beginPath();

  if (flake.pattern === 2) {
    const points = 8;
    for (let point = 0; point < points; point += 1) {
      const angle = flake.angle + (Math.PI * 2 * point) / points;
      const innerRadius = flake.radius * 0.43;
      const outerRadius = flake.radius * (point % 2 === 0 ? 1 : 0.76);
      if (point === 0) context.moveTo(Math.sin(angle) * outerRadius, -Math.cos(angle) * outerRadius);
      else context.lineTo(Math.sin(angle) * outerRadius, -Math.cos(angle) * outerRadius);
      context.lineTo(Math.sin(angle + Math.PI / points) * innerRadius, -Math.cos(angle + Math.PI / points) * innerRadius);
    }
    context.closePath();
    context.fill();
    context.restore();
    return;
  }

  const armCount = flake.pattern === 1 ? 4 : 6;
  const branchLength = flake.radius * (flake.pattern === 1 ? 0.3 : 0.24);
  const branchStart = flake.radius * 0.5;
  const branchAngle = 0.78;

  for (let arm = 0; arm < armCount; arm += 1) {
    const angle = flake.angle + (Math.PI * 2 * arm) / armCount;
    const directionX = Math.sin(angle);
    const directionY = -Math.cos(angle);
    context.moveTo(0, 0);
    context.lineTo(directionX * flake.radius, directionY * flake.radius);
    if (flake.pattern === 0) {
      context.moveTo(directionX * branchStart, directionY * branchStart);
      context.lineTo(
        directionX * branchStart + Math.sin(angle - branchAngle) * branchLength,
        directionY * branchStart - Math.cos(angle - branchAngle) * branchLength
      );
      context.moveTo(directionX * branchStart, directionY * branchStart);
      context.lineTo(
        directionX * branchStart + Math.sin(angle + branchAngle) * branchLength,
        directionY * branchStart - Math.cos(angle + branchAngle) * branchLength
      );
    }
  }

  context.stroke();
  context.beginPath();
  context.arc(0, 0, Math.max(0.9, flake.radius * 0.15), 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function getImageRects(home, scrollY) {
  return Array.from(home.querySelectorAll('img'))
    .map((image) => {
      const rect = image.getBoundingClientRect();
      return {
        left: rect.left,
        right: rect.right,
        top: rect.top + scrollY,
        bottom: rect.bottom + scrollY
      };
    })
    .filter((rect) => rect.right > rect.left && rect.bottom > rect.top);
}

function subtractImageIntervals(left, right, y, imageRects) {
  let intervals = [{ left, right }];
  imageRects.forEach((image) => {
    if (image.top > y + 7 || image.bottom <= y + 2) return;
    intervals = intervals.flatMap((interval) => {
      if (image.right <= interval.left || image.left >= interval.right) return [interval];
      const remaining = [];
      if (image.left > interval.left) remaining.push({ left: interval.left, right: image.left });
      if (image.right < interval.right) remaining.push({ left: image.right, right: interval.right });
      return remaining;
    });
  });
  return intervals.filter((interval) => interval.right - interval.left > 24);
}

export default function SeasonalSnow() {
  const canvasRef = useRef(null);
  const { siteInfo } = useSiteSettings();
  const snowEnabled = siteInfo.visualEffects?.snowEnabled !== false;

  useEffect(() => {
    if (!snowEnabled) return undefined;

    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    const home = canvas?.closest('.winter-home');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const deviceMode = window.matchMedia(MOBILE_QUERY);

    if (!canvas || !context || !home || reducedMotion.matches) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let scrollY = window.scrollY;
    let mobileMode = deviceMode.matches;
    let frameId;
    let lastFrameTime = 0;
    let lastBurstTime = 0;
    let animationRunning = false;
    const pointer = { x: 0, y: 0, screenY: 0, active: false };
    const bursts = [];
    const flakes = [];
    const depthByElement = new Map();
    const patternByElement = new Map();
    const originalStyles = new Map();
    let markedElements = new Set();
    let surfaces = [];
    let imageRects = [];

    const restoreSurface = (element) => {
      element.removeAttribute('data-seasonal-snow-surface');
      const originalImageEdge = originalStyles.get(element)?.imageEdge;
      if (originalImageEdge == null) element.removeAttribute('data-seasonal-snow-image-edge');
      else element.setAttribute('data-seasonal-snow-image-edge', originalImageEdge);
      const original = originalStyles.get(element);
      if (!original) return;
      if (original.position) element.style.setProperty('position', original.position, original.positionPriority);
      else element.style.removeProperty('position');
      if (original.depth) element.style.setProperty('--seasonal-snow-depth', original.depth, original.depthPriority);
      else element.style.removeProperty('--seasonal-snow-depth');
      originalStyles.delete(element);
    };

    const markSurface = (element, imageEdge) => {
      if (!originalStyles.has(element)) {
        originalStyles.set(element, {
          position: element.style.getPropertyValue('position'),
          positionPriority: element.style.getPropertyPriority('position'),
          depth: element.style.getPropertyValue('--seasonal-snow-depth'),
          depthPriority: element.style.getPropertyPriority('--seasonal-snow-depth'),
          imageEdge: element.getAttribute('data-seasonal-snow-image-edge')
        });
      }

      let pattern = patternByElement.get(element);
      if (!pattern) {
        pattern = String(Math.floor(Math.random() * 3) + 1);
        patternByElement.set(element, pattern);
      }

      element.setAttribute('data-seasonal-snow-surface', pattern);
      if (imageEdge) element.setAttribute('data-seasonal-snow-image-edge', 'true');
      else element.removeAttribute('data-seasonal-snow-image-edge');
      if (window.getComputedStyle(element).position === 'static') {
        element.style.setProperty('position', 'relative');
      }

      const depth = depthByElement.get(element) ?? 3.5;
      depthByElement.set(element, depth);
      element.style.setProperty('--seasonal-snow-depth', `${depth}px`);
    };

    const refreshSurfaces = () => {
      imageRects = getImageRects(home, scrollY);
      const nextSurfaces = new Map();

      const addSurface = (element, rect) => {
        if (rect.width < 40 || rect.height < 12) return;
        const top = rect.top + scrollY;
        const includesImage = Boolean(element.querySelector('img'));
        const imageAtTop = includesImage && imageRects.some((image) => (
          image.left < rect.right &&
          image.right > rect.left &&
          image.top <= top + 8 &&
          image.bottom > top
        ));
        if (imageAtTop) {
          nextSurfaces.set(element, {
            element,
            left: rect.left,
            right: rect.right,
            y: top,
            imageEdge: true
          });
          return;
        }

        const clearIntervals = subtractImageIntervals(rect.left, rect.right, top, imageRects);
        if (
          clearIntervals.length !== 1 ||
          clearIntervals[0].left > rect.left + 2 ||
          clearIntervals[0].right < rect.right - 2
        ) return;

        nextSurfaces.set(element, {
          element,
          left: rect.left,
          right: rect.right,
          y: top,
          imageEdge: false
        });
      };

      if (!mobileMode) {
        home.querySelectorAll(SURFACE_SELECTOR).forEach((element) => {
          const rect = element.getBoundingClientRect();
          addSurface(element, rect);
        });
      }

      const nextMarkedElements = new Set(nextSurfaces.keys());
      markedElements.forEach((element) => {
        if (!nextMarkedElements.has(element)) {
          restoreSurface(element);
          depthByElement.delete(element);
          patternByElement.delete(element);
        }
      });

      markedElements = nextMarkedElements;
      markedElements.forEach((element) => {
        const surface = nextSurfaces.get(element);
        markSurface(element, surface.imageEdge);
      });
      surfaces = Array.from(nextSurfaces.values());
    };

    const pointOverImage = (x, y, padding = 0) => imageRects.some((image) => (
      y + padding >= image.top &&
      y - padding <= image.bottom &&
      x + padding >= image.left &&
      x - padding <= image.right
    ));

    const handlePointerMove = (event) => {
      if (event.pointerType !== 'mouse') return;
      pointer.x = event.clientX;
      pointer.screenY = event.clientY;
      pointer.y = pointer.screenY + scrollY;
      pointer.active = true;
    };

    const handlePointerLeave = (event) => {
      if (!event?.relatedTarget) pointer.active = false;
    };

    const handlePointerDown = (event) => {
      if (mobileMode || event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
      const target = event.target.closest(BURST_TARGET_SELECTOR);
      if (!target || !home.contains(target) || pointOverImage(event.clientX, event.clientY + scrollY, 10)) return;

      const now = performance.now();
      if (now - lastBurstTime < 1100) return;
      lastBurstTime = now;

      for (let index = 0; index < 10; index += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2 + 0.9;
        bursts.push({
          x: event.clientX,
          y: event.clientY + scrollY,
          radius: Math.random() * 3 + 5.2,
          opacity: 1,
          angle: Math.random() * Math.PI * 2,
          color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
          pattern: index % 3,
          velocityX: Math.cos(angle) * speed,
          velocityY: Math.sin(angle) * speed - 1.05,
          life: 1
        });
      }
    };

    const handleTransitionEnd = (event) => {
      if (event.propertyName === 'transform' && event.target instanceof Element && home.contains(event.target)) {
        refreshSurfaces();
      }
    };

    const scrollHandler = () => {
      scrollY = window.scrollY;
      if (pointer.active) pointer.y = pointer.screenY + scrollY;
    };

    const mutationObserver = new MutationObserver((records) => {
      const externalChanges = records.some((record) => (
        record.type === 'childList' || !markedElements.has(record.target)
      ));
      if (externalChanges) refreshSurfaces();
    });
    mutationObserver.observe(home, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style', 'class']
    });

    const resizeObserver = new ResizeObserver(refreshSurfaces);
    resizeObserver.observe(home);
    home.querySelectorAll('img').forEach((image) => resizeObserver.observe(image));

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      scrollY = window.scrollY;
      mobileMode = deviceMode.matches;
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const desiredFlakeCount = Math.min(78, Math.max(mobileMode ? 30 : 38, Math.round(width / 18)));
      while (flakes.length < desiredFlakeCount) flakes.push(createFlake(width, height, scrollY, true));
      flakes.length = desiredFlakeCount;
      refreshSurfaces();
    };

    const draw = (time) => {
      if (document.hidden) {
        animationRunning = false;
        return;
      }

      if (lastFrameTime && time - lastFrameTime < FRAME_INTERVAL) {
        frameId = window.requestAnimationFrame(draw);
        return;
      }

      const delta = lastFrameTime ? Math.min((time - lastFrameTime) / 16.67, 2) : 1;
      lastFrameTime = time;
      context.clearRect(0, 0, width, height);

      flakes.forEach((flake) => {
        const previousY = flake.y;
        flake.velocityX *= 0.985 ** delta;
        flake.velocityY += (flake.speed - flake.velocityY) * 0.018 * delta;

        if (pointer.active) {
          const distanceX = flake.x - pointer.x;
          const distanceY = flake.y - pointer.y;
          const distance = Math.hypot(distanceX, distanceY);
          if (distance > 0 && distance < MOUSE_REPULSION_RADIUS) {
            const force = (1 - distance / MOUSE_REPULSION_RADIUS) * 0.44 * delta;
            flake.velocityX += (distanceX / distance) * force;
            flake.velocityY += (distanceY / distance) * force;
          }
        }

        flake.x += (flake.drift + Math.sin(time / 1100 + flake.phase) * 0.25 + flake.velocityX) * delta;
        flake.y += flake.velocityY * delta;
        flake.angle += flake.rotation * delta;

        if (flake.landsOnSurfaces && !mobileMode) {
          for (let index = 0; index < surfaces.length; index += 1) {
            const surface = surfaces[index];
            if (
              !surface.element.isConnected ||
              previousY > surface.y ||
              flake.y + flake.radius < surface.y ||
              flake.x < surface.left ||
              flake.x > surface.right
            ) continue;

            const depth = depthByElement.get(surface.element) ?? 3.5;
            depthByElement.set(surface.element, Math.min(MAX_SNOW_DEPTH, depth + 0.12 + Math.random() * 0.12));
            surface.element.style.setProperty('--seasonal-snow-depth', `${depthByElement.get(surface.element)}px`);
            Object.assign(flake, createFlake(width, height, scrollY));
            break;
          }
        }

        if (flake.y > scrollY + height + flake.radius || flake.y < scrollY - flake.radius * 2) {
          Object.assign(flake, createFlake(width, height, scrollY));
        }
        if (flake.x < -flake.radius) flake.x = width + flake.radius;
        if (flake.x > width + flake.radius) flake.x = -flake.radius;
        if (!pointOverImage(flake.x, flake.y, flake.radius)) drawSnowflake(context, flake, flake.y - scrollY);
      });

      for (let index = bursts.length - 1; index >= 0; index -= 1) {
        const particle = bursts[index];
        particle.x += particle.velocityX * delta;
        particle.y += particle.velocityY * delta;
        particle.velocityY += 0.04 * delta;
        particle.life -= 0.035 * delta;
        particle.angle += 0.05 * delta;

        if (particle.life <= 0) {
          bursts.splice(index, 1);
          continue;
        }
        const screenY = particle.y - scrollY;
        if (!pointOverImage(particle.x, particle.y, particle.radius)) drawSnowflake(context, particle, screenY, particle.life);
      }

      frameId = window.requestAnimationFrame(draw);
    };

    const startAnimation = () => {
      if (animationRunning || document.hidden) return;
      animationRunning = true;
      frameId = window.requestAnimationFrame(draw);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frameId);
        animationRunning = false;
      } else {
        lastFrameTime = 0;
        startAnimation();
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('scroll', scrollHandler, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerout', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    deviceMode.addEventListener('change', resizeCanvas);
    home.addEventListener('transitionend', handleTransitionEnd, true);
    startAnimation();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('scroll', scrollHandler);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerout', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      deviceMode.removeEventListener('change', resizeCanvas);
      home.removeEventListener('transitionend', handleTransitionEnd, true);
      mutationObserver.disconnect();
      resizeObserver.disconnect();
      markedElements.forEach(restoreSurface);
    };
  }, [snowEnabled]);

  return snowEnabled ? <canvas ref={canvasRef} className="seasonal-snow" aria-hidden="true" /> : null;
}
