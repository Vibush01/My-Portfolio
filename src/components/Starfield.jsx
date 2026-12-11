import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import useTheme from '../hooks/useTheme';

const STAR_COLORS = [
  '#FFFFFF',
  '#FFFFAA',
  '#AAAAFF',
  '#FFAAAA',
  '#AAFFAA',
  '#FFAAFF',
  '#AAFFFF',
];

const CONSTELLATION_DEFS = [
  {
    name: 'Orion',
    points: [
      [30, 10],
      [68, 18],
      [58, 48],
      [52, 51],
      [46, 54],
      [38, 90],
      [62, 88],
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 4],
      [2, 3],
      [3, 4],
      [2, 5],
      [4, 6],
    ],
  },
  {
    name: 'Ursa Major',
    points: [
      [15, 20],
      [12, 45],
      [38, 50],
      [40, 25],
      [58, 30],
      [75, 22],
      [92, 12],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [3, 4],
      [4, 5],
      [5, 6],
    ],
  },
  {
    name: 'Cassiopeia',
    points: [
      [8, 48],
      [30, 12],
      [50, 42],
      [70, 10],
      [92, 38],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  {
    name: 'Lyra',
    points: [
      [50, 8],
      [45, 35],
      [70, 40],
      [65, 68],
      [38, 62],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 1],
    ],
  },
  {
    name: 'Corona Borealis',
    points: [
      [10, 55],
      [20, 30],
      [38, 14],
      [58, 10],
      [76, 20],
      [90, 38],
      [96, 58],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
    ],
  },
  {
    name: 'Crux',
    points: [
      [50, 8],
      [88, 50],
      [48, 95],
      [12, 48],
    ],
    edges: [
      [0, 2],
      [1, 3],
    ],
  },
  {
    name: 'Corvus',
    points: [
      [20, 20],
      [80, 15],
      [70, 75],
      [25, 70],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
    ],
  },
  {
    name: 'Triangulum',
    points: [
      [50, 10],
      [90, 85],
      [10, 85],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 0],
    ],
  },
  {
    name: 'Scorpius',
    points: [
      [30, 10],
      [45, 8],
      [50, 25],
      [58, 42],
      [60, 60],
      [52, 75],
      [38, 85],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
    ],
  },
  {
    name: 'Leo',
    points: [
      [20, 70],
      [18, 50],
      [25, 30],
      [38, 18],
      [50, 15],
      [58, 25],
      [65, 45],
      [88, 55],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [0, 6],
      [6, 7],
      [7, 0],
    ],
  },
  {
    name: 'Cygnus',
    points: [
      [50, 8],
      [50, 40],
      [50, 90],
      [15, 45],
      [85, 42],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
      [1, 4],
    ],
  },
  {
    name: 'Gemini',
    points: [
      [35, 10],
      [32, 40],
      [28, 80],
      [55, 12],
      [58, 42],
      [62, 82],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [3, 4],
      [4, 5],
      [0, 3],
    ],
  },
  {
    name: 'Taurus',
    points: [
      [10, 15],
      [30, 45],
      [50, 55],
      [70, 42],
      [90, 12],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  {
    name: 'Aquila',
    points: [
      [50, 10],
      [50, 45],
      [50, 85],
      [20, 50],
      [80, 42],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
      [1, 4],
    ],
  },
  {
    name: 'Pegasus',
    points: [
      [25, 20],
      [78, 15],
      [80, 65],
      [28, 68],
      [10, 50],
      [5, 25],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [3, 4],
      [4, 5],
    ],
  },
  {
    name: 'Perseus',
    points: [
      [15, 20],
      [35, 15],
      [50, 35],
      [62, 55],
      [75, 70],
      [90, 85],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
    ],
  },
  {
    name: 'Draco',
    points: [
      [10, 90],
      [28, 68],
      [52, 72],
      [48, 40],
      [65, 22],
      [78, 10],
      [90, 16],
      [86, 28],
      [74, 24],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 8],
      [8, 5],
    ],
  },
  {
    name: 'Hercules',
    points: [
      [40, 35],
      [60, 32],
      [65, 55],
      [38, 58],
      [20, 15],
      [78, 12],
      [82, 80],
      [15, 82],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7],
    ],
  },
  {
    name: 'Bootes',
    points: [
      [50, 90],
      [30, 60],
      [70, 58],
      [35, 20],
      [62, 18],
      [48, 8],
    ],
    edges: [
      [0, 1],
      [1, 3],
      [3, 5],
      [5, 4],
      [4, 2],
      [2, 0],
    ],
  },
  {
    name: 'Sagittarius',
    points: [
      [10, 45],
      [25, 20],
      [50, 15],
      [75, 25],
      [85, 50],
      [65, 70],
      [35, 68],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 0],
    ],
  },
  {
    name: 'Libra',
    points: [
      [20, 40],
      [50, 15],
      [80, 42],
      [50, 75],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
    ],
  },
  {
    name: 'Delphinus',
    points: [
      [40, 20],
      [65, 15],
      [70, 45],
      [42, 50],
      [20, 75],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [3, 4],
    ],
  },
  {
    name: 'Ursa Minor',
    points: [
      [90, 10],
      [72, 20],
      [58, 30],
      [40, 35],
      [20, 30],
      [15, 50],
      [35, 55],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 3],
    ],
  },
];

function drawConstellations(ctx, constellations, hoveredIndex) {
  constellations.forEach((constellation, idx) => {
    const isHovered = idx === hoveredIndex;
    const { points, edges } = constellation;

    ctx.save();
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = isHovered
      ? 'rgba(255, 255, 255, 0.65)'
      : 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    edges.forEach(([startIdx, endIdx]) => {
      const p1 = points[startIdx];
      const p2 = points[endIdx];
      ctx.moveTo(p1.x + 1.5, p1.y + 1.5);
      ctx.lineTo(p2.x + 1.5, p2.y + 1.5);
    });
    ctx.stroke();
    ctx.restore();

    const reticlePad = isHovered ? 4 : 3;
    ctx.strokeStyle = isHovered
      ? 'rgba(255, 255, 255, 0.75)'
      : 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 1;
    points.forEach((p) => {
      ctx.strokeRect(
        p.x - reticlePad,
        p.y - reticlePad,
        3 + 2 * reticlePad,
        3 + 2 * reticlePad
      );
    });
  });
}

function drawAndUpdateStar(ctx, star) {
  ctx.fillStyle = star.color;
  ctx.globalAlpha = star.currentOpacity;
  ctx.fillRect(star.x, star.y, 3, 3);

  if (star.twinkle) {
    star.twinkleTimer += 0.0625;
    if (star.twinkleTimer >= star.twinkleSpeed) {
      star.twinkleTimer = 0;
      star.twinkleDirection *= -1;
    }
    const progress = star.twinkleTimer / star.twinkleSpeed;
    const dimOpacity = 0.3 * star.baseOpacity;
    star.currentOpacity =
      progress < 0.5
        ? star.twinkleDirection < 0
          ? star.baseOpacity
          : dimOpacity
        : star.twinkleDirection < 0
          ? dimOpacity
          : star.baseOpacity;
  }
}

function createStar(canvas) {
  const x = 3 * Math.floor((canvas.width / 3) * Math.random());
  const y = 3 * Math.floor((canvas.height / 3) * Math.random());
  const color = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
  const baseOpacity = 0.5 * Math.random() + 0.4;
  return {
    x,
    y,
    color,
    baseOpacity,
    currentOpacity: baseOpacity,
    twinkle: Math.random() < 0.5,
    twinkleSpeed: 2 + 2 * Math.random(),
    twinkleDirection: -1,
    twinkleTimer: 0,
  };
}

function placeConstellationInMargin(width, desiredScale) {
  const center = width / 2;
  const rightStart = center + 430 + 20;
  const leftEnd = center - 430 - 20;
  const rightSpace = width - rightStart;

  for (let scale = desiredScale; scale >= 50; scale -= 20) {
    const fitsLeft = leftEnd >= scale;
    const fitsRight = rightSpace >= scale;
    if (fitsLeft || fitsRight) {
      const useLeft = fitsLeft && (!fitsRight || Math.random() < 0.5);
      const anchorX = useLeft
        ? scale / 2 + Math.random() * (leftEnd - scale)
        : rightStart + scale / 2 + Math.random() * (rightSpace - scale);
      return { anchorX, scale };
    }
  }
  return null;
}

function distanceToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  let t = lenSq === 0 ? 0 : ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function findHoveredConstellation(mx, my, constellations) {
  for (let i = 0; i < constellations.length; i++) {
    const { points, edges } = constellations[i];
    for (const [a, b] of edges) {
      const p1 = points[a];
      const p2 = points[b];
      if (distanceToSegment(mx, my, p1.x, p1.y, p2.x, p2.y) <= 10) {
        return i;
      }
    }
  }
  return -1;
}

export default function Starfield() {
  const canvasRef = useRef(null);
  const tooltipRef = useRef(null);
  const animFrameRef = useRef(null);
  const starsRef = useRef([]);
  const constellationStarsRef = useRef([]);
  const constellationsRef = useRef([]);
  const hoveredIndexRef = useRef(-1);
  const shootingStarsRef = useRef([]);
  const lastFrameRef = useRef(0);

  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const populateScene = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const starCount = Math.floor(canvas.width * canvas.height * 3e-5);
    starsRef.current = Array.from({ length: starCount }, () =>
      createStar(canvas)
    );

    const targetCount = 2 + Math.floor(4 * Math.random());
    const pool = [...CONSTELLATION_DEFS];
    const stars = [];
    const placed = [];

    for (let i = 0; i < targetCount && pool.length > 0; i++) {
      const pick = Math.floor(Math.random() * pool.length);
      const def = pool.splice(pick, 1)[0];
      const desiredScale = 90 + 110 * Math.random();
      const slot = placeConstellationInMargin(canvas.width, desiredScale);
      if (!slot) continue;

      const { anchorX, scale } = slot;
      const anchorY =
        canvas.height <= scale
          ? canvas.height / 2
          : scale / 2 + Math.random() * (canvas.height - scale);

      const points = def.points.map(([px, py]) => ({
        x: anchorX + (px / 100 - 0.5) * scale,
        y: anchorY + (py / 100 - 0.5) * scale,
      }));

      points.forEach((pt) => {
        stars.push({
          x: pt.x,
          y: pt.y,
          color: '#FFFFFF',
          baseOpacity: 0.75 + 0.25 * Math.random(),
          currentOpacity: 0.9,
          twinkle: Math.random() < 0.5,
          twinkleSpeed: 2 + 2 * Math.random(),
          twinkleDirection: -1,
          twinkleTimer: 0,
        });
      });

      placed.push({
        points,
        edges: def.edges,
        name: def.name,
      });
    }

    constellationStarsRef.current = stars;
    constellationsRef.current = placed;
  }, []);

  const respawnSomeStars = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || starsRef.current.length === 0) return;
    const count = Math.max(1, Math.floor(0.08 * starsRef.current.length));
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(Math.random() * starsRef.current.length);
      starsRef.current[idx] = createStar(canvas);
    }
  }, []);

  const spawnShootingStar = useCallback(
    () => ({
      x: Math.random() * window.innerWidth,
      y: 0,
      angle: 45 + 90 * Math.random(),
      speed: 5 * Math.random() + 8,
      distance: 0,
      trail: [],
    }),
    []
  );

  const renderFrame = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    starsRef.current.forEach((s) => drawAndUpdateStar(ctx, s));
    constellationStarsRef.current.forEach((s) => drawAndUpdateStar(ctx, s));
    ctx.globalAlpha = 1;
    drawConstellations(ctx, constellationsRef.current, hoveredIndexRef.current);

    if (shootingStarsRef.current.length > 0) {
      shootingStarsRef.current = shootingStarsRef.current
        .map((star) => {
          const rad = (star.angle * Math.PI) / 180;
          const nx = star.x + star.speed * Math.cos(rad);
          const ny = star.y + star.speed * Math.sin(rad);
          const ndist = star.distance + star.speed;
          const trail = [...star.trail];
          if (ndist % 8 < star.speed) {
            trail.push({ x: star.x, y: star.y, opacity: 1 });
          }
          const nextTrail = trail
            .map((t) => ({ ...t, opacity: t.opacity - 0.1 }))
            .filter((t) => t.opacity > 0);
          return {
            ...star,
            x: nx,
            y: ny,
            distance: ndist,
            trail: nextTrail,
          };
        })
        .filter(
          (star) =>
            star.x >= -30 &&
            star.x <= canvas.width + 30 &&
            star.y >= -30 &&
            star.y <= canvas.height + 30
        )
        .slice(-2);

      shootingStarsRef.current.forEach((star) => {
        star.trail.forEach((t) => {
          ctx.fillStyle = `rgba(180, 242, 255, ${t.opacity})`;
          ctx.fillRect(t.x, t.y, 2, 2);
        });

        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = 1;
        for (let row = 0; row < 2; row++) {
          for (let col = 0; col < 4; col++) {
            if ((col !== 0 || row !== 1) && (col !== 3 || row !== 0)) {
              ctx.fillRect(star.x + 2 * col, star.y + 2 * row, 2, 2);
            }
          }
        }
      });
    }
  }, []);

  useEffect(() => {
    let shootTimer;
    let respawnInterval;
    let tooltipFrame = 0;

    if (!isDark) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = document.documentElement.scrollHeight;
      populateScene();
    };
    resizeCanvas();

    const drawStatic = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      [...starsRef.current, ...constellationStarsRef.current].forEach((s) => {
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.baseOpacity;
        ctx.fillRect(s.x, s.y, 3, 3);
      });
      ctx.globalAlpha = 1;
      drawConstellations(ctx, constellationsRef.current, hoveredIndexRef.current);
    };

    const tick = (timestamp) => {
      if (timestamp - lastFrameRef.current >= 62.5) {
        lastFrameRef.current = timestamp;
        renderFrame();
      }
      animFrameRef.current = requestAnimationFrame(tick);
    };

    if (reducedMotion) {
      drawStatic();
    } else {
      animFrameRef.current = requestAnimationFrame(tick);
      const scheduleShoot = () => {
        if (shootingStarsRef.current.length < 2) {
          shootingStarsRef.current = [
            ...shootingStarsRef.current,
            spawnShootingStar(),
          ];
        }
        shootTimer = setTimeout(scheduleShoot, 6000 * Math.random() + 4000);
      };
      shootTimer = setTimeout(scheduleShoot, 3000);
      respawnInterval = setInterval(respawnSomeStars, 6000);
    }

    window.addEventListener('resize', resizeCanvas);
    const resizeObserver = new ResizeObserver(() => resizeCanvas());
    resizeObserver.observe(document.body);

    const targetPos = { x: 0, y: 0 };
    const currentPos = { x: 0, y: 0 };
    let lastShownIndex = -1;

    const updateTooltip = () => {
      const tip = tooltipRef.current;
      if (tip) {
        const factor = reducedMotion ? 1 : 0.28;
        currentPos.x += (targetPos.x - currentPos.x) * factor;
        currentPos.y += (targetPos.y - currentPos.y) * factor;
        tip.style.transform = `translate(-50%, -100%) translate(${currentPos.x}px, ${currentPos.y - 14}px)`;

        const idx = hoveredIndexRef.current;
        if (idx !== lastShownIndex) {
          lastShownIndex = idx;
          if (idx === -1) {
            tip.style.opacity = '0';
          } else {
            tip.textContent = constellationsRef.current[idx]?.name ?? '';
            tip.style.opacity = '1';
          }
        }
      }
      tooltipFrame = requestAnimationFrame(updateTooltip);
    };
    tooltipFrame = requestAnimationFrame(updateTooltip);

    const handleMouseMove = (e) => {
      targetPos.x = e.clientX;
      targetPos.y = e.clientY;
      const rect = canvas.getBoundingClientRect();
      const idx = findHoveredConstellation(
        e.clientX - rect.left,
        e.clientY - rect.top,
        constellationsRef.current
      );
      if (idx !== hoveredIndexRef.current) {
        hoveredIndexRef.current = idx;
        if (reducedMotion) drawStatic();
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (tooltipFrame) cancelAnimationFrame(tooltipFrame);
      if (shootTimer) clearTimeout(shootTimer);
      if (respawnInterval) clearInterval(respawnInterval);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
    };
  }, [isDark, populateScene, renderFrame, spawnShootingStar, respawnSomeStars]);

  if (!isDark) {
    return (
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(var(--border) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
        aria-hidden="true"
      />
    );
  }

  const tooltip = (
    <div
      ref={tooltipRef}
      className="fixed left-0 top-0 z-50 whitespace-nowrap border border-dashed border-accent/60 bg-bg/90 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-fg opacity-0 pointer-events-none transition-opacity duration-200"
      aria-hidden="true"
    />
  );

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 -z-10 pointer-events-none"
        aria-hidden="true"
      />
      {createPortal(tooltip, document.body)}
    </>
  );
}
