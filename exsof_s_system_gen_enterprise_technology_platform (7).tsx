import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Layers,
  Users,
  Code2,
  Globe,
  Server,
  Sparkles,
  Cpu,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Play,
  FileText,
  Clock,
  Upload,
  Check,
  AlertCircle,
  Lock,
  ExternalLink,
  Compass,
  Briefcase,
  Award,
  BookOpen,
  Terminal,
  Database,
  Smartphone,
  Share2,
  Sliders,
  Shield,
  MessageSquare,
  Info,
  Building2,
  Instagram,
  Youtube,
  Send,
  Pin
} from 'lucide-react';

/**
 * ============================================================================
 * EXSOFÓS SYSTEM GEN — DESIGN TOKENS & BRAND CONSTANTS
 * ============================================================================
 * Palette:
 * - Deep Forest Green: #073321
 * - White:             #FFFFFF
 * - Pale Sage:         #EAF2ED
 * - Soft Off-White:    #F7FAF8
 * - Dark Text:         #14231C
 * - Muted Green:       #789284
 * - Subtle Borders:    #DCE6DF
 */

const BRAND = {
  name: 'ExSofós System GEN',
  tagline: 'Extreme Wisdom in Enterprise Technology',
  announcementLeft: 'EXTREME WISDOM IN ENTERPRISE TECHNOLOGY.',
  announcementRight: 'ENGINEERING WITH PURPOSE · WOLAITA SODO, ETHIOPIA.',
  logoDesktopUrl: 'https://i.postimg.cc/W480HqH1/Screenshot-2026-11-30-041136.png',
  logoMobileUrl: 'https://i.postimg.cc/7ZXvPxNG/Exsofos-System-Gen-Global-Network-Logo.png',
  careerCardLogoUrl: 'https://i.postimg.cc/6qWmXCB3/Ex-Sofos.png',
  location: 'Wolaita Sodo, South Ethiopia, Ethiopia',
  email: 'exsofosystems@ethionet.et',
  phones: ['+251958753308', '+251928808281'],
  whatsapp: '+251958753308',
  founder: {
    name: 'Abenezer Samuel',
    role: 'Founder & Chief Executive Officer',
    message:
      'At ExSofós System GEN, we believe that enterprise technology should never be an ornament or a temporary fix. Rooted in the principle of Extreme Wisdom—combining deep analytical rigor with disciplined engineering—our purpose is to architect dependable digital systems that create lasting operational clarity, institutional resilience, and sustainable opportunity for organizations across Ethiopia and beyond.'
  },
  socials: [
    { name: 'Instagram', url: 'https://instagram.com/exsofos2026', handle: '@exsofos2026' },
    { name: 'TikTok', url: 'https://tiktok.com/@exsofos', handle: '@exsofos' },
    { name: 'X', url: 'https://x.com/ExSofsSystib4h', handle: '@ExSofsSystib4h' },
    { name: 'Telegram', url: 'https://t.me/exsofos', handle: 't.me/exsofos' },
    {
      name: 'YouTube',
      url: 'https://youtube.com/@exsofosgen?si=1Rf1DObyVAJJ4NJz',
      handle: '@exsofosgen'
    }
  ]
};

type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/case-studies'
  | '/endorsements'
  | '/insights'
  | '/careers'
  | '/contact';

interface NavItem {
  label: string;
  path: PageRoute;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Overview', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Capabilities', path: '/services' },
  { label: 'Case Studies', path: '/case-studies' },
  { label: 'Client Endorsements', path: '/endorsements' },
  { label: 'Insights', path: '/insights' },
  { label: 'Careers', path: '/careers' }
];

// ============================================================================
// CUSTOM SVG, CANVAS & MOTION COMPONENTS
// ============================================================================

/**
 * Subtle Desktop Cursor-Following Radial Sage Ambient Light
 * Respects touch devices and prefers-reduced-motion.
 */
const DesktopAmbientCursorGlow: React.FC = () => {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReduced) return;

    setEnabled(true);
    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  if (!enabled || !pos) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{
        background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(7, 51, 33, 0.045), transparent 70%)`
      }}
    />
  );
};

/**
 * Scroll-Triggered Intersection Reveal Wrapper
 */
const RevealSection: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${className}`}
    >
      {children}
    </div>
  );
};

/**
 * Top Scroll Progress Line (Modern Tech Motion Indicator)
 */
const TopScrollProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-50 bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-[#073321] via-[#4EA87E] to-[#9BE3BF] transition-all duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

/**
 * Interactive Rotating Global Network Globe Canvas (Inspired by image_7e1fd5.jpg)
 * Renders an illuminated 3D wireframe globe with rotating orbital lattice nodes
 * and atmospheric horizon glow inside the deep-green footer.
 */
const RotatingGlobalNetworkCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId: number;
    let rotation = 0;

    // Generate Fibonacci sphere points + continental cluster density
    const numNodes = 170;
    const nodes: { lat: number; lon: number; size: number; bright: boolean }[] = [];
    const goldenRatio = (1 + Math.sqrt(5)) / 2;

    for (let i = 0; i < numNodes; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numNodes);
      const lat = phi - Math.PI / 2;
      const lon = theta % (2 * Math.PI);
      nodes.push({
        lat,
        lon,
        size: i % 5 === 0 ? 2.2 : 1.25,
        bright: i % 4 === 0
      });
    }

    // Outer orbital constellation satellites
    const satellites = Array.from({ length: 28 }, (_, idx) => ({
      lat: ((idx * 37) % 140 - 70) * (Math.PI / 180),
      lon: ((idx * 53) % 360) * (Math.PI / 180),
      alt: 1.13 + (idx % 4) * 0.045
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;

      ctx.clearRect(0, 0, w, h);

      // Position globe horizon dome in lower-right / center-right of footer
      const cx = w * 0.72;
      const cy = h * 0.88;
      const radius = Math.min(Math.max(w * 0.34, 240), 460);

      // Atmospheric Horizon Radial Glow
      const horizonGlow = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.65,
        cx,
        cy,
        radius * 1.32
      );
      horizonGlow.addColorStop(0, 'rgba(78, 168, 126, 0.14)');
      horizonGlow.addColorStop(0.55, 'rgba(126, 224, 184, 0.22)');
      horizonGlow.addColorStop(0.75, 'rgba(56, 189, 248, 0.10)');
      horizonGlow.addColorStop(1, 'rgba(7, 51, 33, 0)');

      ctx.fillStyle = horizonGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.32, 0, Math.PI * 2);
      ctx.fill();

      // Core Sphere Rim
      ctx.strokeStyle = 'rgba(155, 227, 191, 0.32)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Latitude & Longitude Wireframe Lines
      ctx.strokeStyle = 'rgba(155, 227, 191, 0.10)';
      ctx.lineWidth = 0.8;

      for (let latDeg = -60; latDeg <= 60; latDeg += 30) {
        const latRad = (latDeg * Math.PI) / 180;
        const rLat = Math.cos(latRad) * radius;
        const yLat = cy - Math.sin(latRad) * radius * 0.92;
        ctx.beginPath();
        ctx.ellipse(cx, yLat, rLat, rLat * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Project 3D sphere points
      const projected: { x: number; y: number; z: number; size: number; bright: boolean }[] = [];
      const tilt = 0.28;

      for (const node of nodes) {
        const lon = node.lon + rotation;
        const x3d = Math.cos(node.lat) * Math.sin(lon);
        const y3d =
          Math.sin(node.lat) * Math.cos(tilt) -
          Math.cos(node.lat) * Math.cos(lon) * Math.sin(tilt);
        const z3d =
          Math.sin(node.lat) * Math.sin(tilt) +
          Math.cos(node.lat) * Math.cos(lon) * Math.cos(tilt);

        if (z3d > -0.15) {
          projected.push({
            x: cx + x3d * radius,
            y: cy - y3d * radius,
            z: z3d,
            size: node.size,
            bright: node.bright
          });
        }
      }

      // Draw Network Mesh Edges between nearby front-facing nodes
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x;
          const dy = projected[i].y - projected[j].y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 3400) {
            const alpha =
              (1 - distSq / 3400) *
              0.28 *
              Math.min(1, (projected[i].z + 0.3));
            if (alpha > 0.02) {
              ctx.strokeStyle = `rgba(155, 227, 191, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.75;
              ctx.beginPath();
              ctx.moveTo(projected[i].x, projected[i].y);
              ctx.lineTo(projected[j].x, projected[j].y);
              ctx.stroke();
            }
          }
        }
      }

      // Draw Illuminated City / Data Nodes
      for (const p of projected) {
        const alpha = Math.max(0.15, Math.min(0.95, p.z + 0.35));
        ctx.fillStyle = p.bright
          ? `rgba(234, 242, 237, ${alpha.toFixed(3)})`
          : `rgba(120, 210, 168, ${(alpha * 0.75).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw Outer Orbital Constellation Ring & Satellites
      const satProjected: { x: number; y: number; z: number }[] = [];
      for (const sat of satellites) {
        const lon = sat.lon - rotation * 1.35;
        const rSat = radius * sat.alt;
        const x3d = Math.cos(sat.lat) * Math.sin(lon);
        const y3d =
          Math.sin(sat.lat) * Math.cos(tilt) -
          Math.cos(sat.lat) * Math.cos(lon) * Math.sin(tilt);
        const z3d =
          Math.sin(sat.lat) * Math.sin(tilt) +
          Math.cos(sat.lat) * Math.cos(lon) * Math.cos(tilt);

        if (z3d > -0.25) {
          satProjected.push({
            x: cx + x3d * rSat,
            y: cy - y3d * rSat,
            z: z3d
          });
        }
      }

      for (let i = 0; i < satProjected.length; i++) {
        const sp = satProjected[i];
        ctx.fillStyle = 'rgba(186, 230, 253, 0.75)';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 1.8, 0, Math.PI * 2);
        ctx.fill();

        const next = satProjected[(i + 1) % satProjected.length];
        const dSq = (sp.x - next.x) ** 2 + (sp.y - next.y) ** 2;
        if (dSq < 18000) {
          ctx.strokeStyle = 'rgba(155, 227, 191, 0.22)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(sp.x, sp.y);
          ctx.lineTo(next.x, next.y);
          ctx.stroke();
        }
      }

      if (!prefersReduced) {
        rotation += 0.0022;
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
    />
  );
};

/**
 * Circular ExSofós Operating-System Architectural Illustration
 * Used in Overview Section 3 ("What We Do") with subtle orbital motion
 */
const ExSofosOperatingSystemDiagram: React.FC = () => {
  return (
    <div className="relative w-full max-w-[460px] mx-auto aspect-square flex items-center justify-center select-none">
      {/* Subtle Radial Backdrop */}
      <div
        className="absolute inset-6 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(234,242,237,0.9) 0%, rgba(247,250,248,0.2) 70%, transparent 100%)'
        }}
      />

      <svg
        viewBox="0 0 460 460"
        className="w-full h-full overflow-visible"
        role="img"
        aria-label="ExSofós System GEN Enterprise Operating Architecture"
      >
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#073321" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#789284" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#073321" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Outer Dashed Orbital Ring */}
        <g className="origin-center animate-[spin_90s_linear_infinite]">
          <circle
            cx="230"
            cy="230"
            r="204"
            fill="none"
            stroke="#DCE6DF"
            strokeWidth="1.25"
            strokeDasharray="4 6"
          />
          <circle cx="230" cy="26" r="4" fill="#073321" />
          <circle cx="434" cy="230" r="3.5" fill="#789284" />
          <circle cx="26" cy="230" r="3.5" fill="#789284" />
        </g>

        {/* Middle Precision Ring */}
        <g className="origin-center animate-[spin_65s_linear_infinite_reverse]">
          <circle
            cx="230"
            cy="230"
            r="152"
            fill="none"
            stroke="url(#ringGrad)"
            strokeWidth="1.5"
          />
          <circle cx="337" cy="123" r="4.5" fill="#073321" />
          <circle cx="123" cy="337" r="4.5" fill="#073321" />
        </g>

        {/* Inner Structural Ring */}
        <circle
          cx="230"
          cy="230"
          r="102"
          fill="#FFFFFF"
          stroke="#DCE6DF"
          strokeWidth="1.25"
        />

        {/* Crosshair Axis Lines */}
        <line x1="230" y1="42" x2="230" y2="128" stroke="#DCE6DF" strokeWidth="1" />
        <line x1="230" y1="332" x2="230" y2="418" stroke="#DCE6DF" strokeWidth="1" />
        <line x1="42" y1="230" x2="128" y2="230" stroke="#DCE6DF" strokeWidth="1" />
        <line x1="332" y1="230" x2="418" y2="230" stroke="#DCE6DF" strokeWidth="1" />

        {/* Central Core */}
        <circle cx="230" cy="230" r="64" fill="#073321" />
        <circle
          cx="230"
          cy="230"
          r="56"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.16"
          strokeWidth="1"
        />

        {/* Core Typography */}
        <text
          x="230"
          y="224"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="13"
          fontWeight="600"
          letterSpacing="2.5"
        >
          EXSOFÓS
        </text>
        <text
          x="230"
          y="243"
          textAnchor="middle"
          fill="#EAF2ED"
          fontSize="9"
          fontWeight="500"
          letterSpacing="2"
          opacity="0.85"
        >
          SYSTEM GEN
        </text>
      </svg>

      {/* Four Anchored Pillar Badges (Half-Curved Four Directions) */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-white border border-[#DCE6DF] rounded-xl px-3.5 py-1.5 shadow-xs">
        <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#073321]">
          01 · Software & ERP
        </span>
      </div>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white border border-[#DCE6DF] rounded-xl px-3.5 py-1.5 shadow-xs">
        <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#073321]">
          03 · Infrastructure & Security
        </span>
      </div>
      <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 bg-white border border-[#DCE6DF] rounded-xl px-3 py-1.5 shadow-xs">
        <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#073321]">
          04 · Applied AI
        </span>
      </div>
      <div className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 bg-white border border-[#DCE6DF] rounded-xl px-3 py-1.5 shadow-xs">
        <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#073321]">
          02 · Digital Platforms
        </span>
      </div>
    </div>
  );
};

/**
 * Editorial Collaboration Illustration / Photographic Frame for Hero
 * Half-curved edges on all four directions + subtle tech telemetry motion
 */
const EnterpriseHeroVisual: React.FC<{ onNavigate: (path: PageRoute) => void }> = ({
  onNavigate
}) => {
  return (
    <div className="relative w-full">
      {/* Main Architectural Frame (Half-curved four corners) */}
      <div className="relative bg-[#073321] border border-[#DCE6DF] rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/12] shadow-sm">
        {/* Architectural Grid Pattern */}
        <svg
          className="w-full h-full object-cover"
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="ExSofós System GEN Collaborative Systems Engineering Architecture"
        >
          <rect width="800" height="600" fill="#073321" />
          {/* Subtle Architectural Grid */}
          <g stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1">
            <line x1="100" y1="0" x2="100" y2="600" />
            <line x1="200" y1="0" x2="200" y2="600" />
            <line x1="300" y1="0" x2="300" y2="600" />
            <line x1="400" y1="0" x2="400" y2="600" />
            <line x1="500" y1="0" x2="500" y2="600" />
            <line x1="600" y1="0" x2="600" y2="600" />
            <line x1="700" y1="0" x2="700" y2="600" />
            <line x1="0" y1="100" x2="800" y2="100" />
            <line x1="0" y1="200" x2="800" y2="200" />
            <line x1="0" y1="300" x2="800" y2="300" />
            <line x1="0" y1="400" x2="800" y2="400" />
            <line x1="0" y1="500" x2="800" y2="500" />
          </g>

          {/* Geometric Wisdom & Systems Composition */}
          <circle
            cx="540"
            cy="270"
            r="195"
            stroke="#EAF2ED"
            strokeOpacity="0.14"
            strokeWidth="1.2"
          />
          <circle
            cx="540"
            cy="270"
            r="135"
            stroke="#EAF2ED"
            strokeOpacity="0.22"
            strokeWidth="1.2"
            strokeDasharray="5 5"
          />
          <circle
            cx="540"
            cy="270"
            r="75"
            fill="#0B442D"
            stroke="#789284"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />

          {/* Clean Enterprise System Interface Wireframe */}
          <rect
            x="72"
            y="84"
            width="380"
            height="250"
            rx="12"
            fill="#0B3E29"
            stroke="#789284"
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
          <line
            x1="72"
            y1="118"
            x2="452"
            y2="118"
            stroke="#789284"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <circle cx="92" cy="101" r="4" fill="#789284" />
          <circle cx="106" cy="101" r="4" fill="#789284" fillOpacity="0.6" />
          <circle cx="120" cy="101" r="4" fill="#789284" fillOpacity="0.35" />

          {/* Structured Modules Inside Frame */}
          <rect
            x="96"
            y="140"
            width="154"
            height="74"
            rx="8"
            fill="#073321"
            stroke="#DCE6DF"
            strokeOpacity="0.22"
          />
          <rect x="110" y="156" width="76" height="6" rx="3" fill="#EAF2ED" fillOpacity="0.8" />
          <rect x="110" y="172" width="118" height="4" rx="2" fill="#789284" fillOpacity="0.65" />
          <rect x="110" y="184" width="96" height="4" rx="2" fill="#789284" fillOpacity="0.45" />

          <rect
            x="268"
            y="140"
            width="160"
            height="74"
            rx="8"
            fill="#073321"
            stroke="#DCE6DF"
            strokeOpacity="0.22"
          />
          <rect x="282" y="156" width="84" height="6" rx="3" fill="#EAF2ED" fillOpacity="0.8" />
          <rect x="282" y="172" width="124" height="4" rx="2" fill="#789284" fillOpacity="0.65" />
          <rect x="282" y="184" width="102" height="4" rx="2" fill="#789284" fillOpacity="0.45" />

          <rect
            x="96"
            y="232"
            width="332"
            height="78"
            rx="8"
            fill="#073321"
            stroke="#DCE6DF"
            strokeOpacity="0.22"
          />
          <rect x="112" y="250" width="110" height="6" rx="3" fill="#EAF2ED" fillOpacity="0.8" />
          <rect x="112" y="268" width="286" height="4" rx="2" fill="#789284" fillOpacity="0.55" />
          <rect x="112" y="280" width="230" height="4" rx="2" fill="#789284" fillOpacity="0.4" />

          {/* Connected Nodes */}
          <line
            x1="452"
            y1="208"
            x2="540"
            y2="270"
            stroke="#EAF2ED"
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
          <circle cx="452" cy="208" r="5" fill="#EAF2ED" />
          <circle cx="540" cy="270" r="8" fill="#EAF2ED" />
          <circle
            cx="540"
            cy="270"
            r="16"
            stroke="#EAF2ED"
            strokeOpacity="0.45"
            strokeWidth="1"
          />

          {/* Subtle Location Tag */}
          <text
            x="72"
            y="378"
            fill="#EAF2ED"
            fillOpacity="0.7"
            fontSize="11"
            letterSpacing="3"
            fontWeight="500"
          >
            WOLAITA SODO · ENTERPRISE ENGINEERING DESK
          </text>
          <text x="72" y="402" fill="#789284" fontSize="11" letterSpacing="2">
            SYSTEMS ARCHITECTURE · ERP · INFRASTRUCTURE · APPLIED AI
          </text>
        </svg>
      </div>

      {/* Small Overlapping Caption Card (Half-curved four directions) */}
      <div className="relative sm:absolute sm:-bottom-6 sm:left-6 sm:right-12 mt-4 sm:mt-0 bg-white border border-[#DCE6DF] rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#789284]">
              INSTITUTIONAL ENGINEERING PRACTICE
            </p>
            <p className="text-sm font-medium text-[#14231C] mt-1">
              Architected for operational clarity, security governance, and long-term continuity.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/case-studies')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#073321] hover:text-[#14231C] shrink-0 group cursor-pointer"
          >
            <span>Inspect Work</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// RESPONSIVE YOUTUBE EMBED COMPONENT (FIXED EMBEDDING & FALLBACK)
// ============================================================================

interface EndorsementVideo {
  id: string;
  youtubeId: string;
  url: string;
  label: string;
  title: string;
  description: string;
}

const ENDORSEMENT_VIDEOS: EndorsementVideo[] = [
  {
    id: 'video-01',
    youtubeId: 'fJgFejPF2oY',
    url: 'https://youtu.be/fJgFejPF2oY',
    label: 'INTERVIEW 01 · FEATURED PERSPECTIVE',
    title: 'Verified Client Perspective — Enterprise Platform Collaboration',
    description:
      'Direct stakeholder perspective discussing operational collaboration, technical execution, and system delivery with ExSofós System GEN.'
  },
  {
    id: 'video-02',
    youtubeId: 'muGltIqxEvU',
    url: 'https://youtu.be/muGltIqxEvU',
    label: 'INTERVIEW 02 · ARCHIVE RECORDING',
    title: 'Verified Client Perspective — Digital Operations & Engineering Support',
    description:
      'Recorded conversation examining platform architecture, communication discipline, and long-term technical partnership.'
  }
];

interface CapabilityService {
  title: string;
  description: string;
}

interface CapabilityCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  services: CapabilityService[];
}

const CAPABILITY_CATEGORIES: CapabilityCategory[] = [
  {
    id: 'software-development',
    number: 'CATEGORY 01 · SOFTWARE DEVELOPMENT',
    title: 'Software Development',
    subtitle:
      'Mission-critical applications, modular ERP ecosystems, and resilient API integrations engineered for institutional clarity.',
    icon: Code2,
    services: [
      {
        title: 'Custom Software Solutions',
        description:
          'Bespoke operational platforms tailored to complex organizational workflows, business rules, and internal governance.'
      },
      {
        title: 'Web Application Development',
        description:
          'High-availability, browser-based enterprise portals engineered with clean architecture, role-based access, and responsive performance.'
      },
      {
        title: 'Android Application Development',
        description:
          'Native and cross-device Android applications built for field operations, customer engagement, and real-time synchronization.'
      },
      {
        title: 'Enterprise Systems',
        description:
          'Core institutional platforms unifying departmental data, audit trails, reporting pipelines, and multi-branch operations.'
      },
      {
        title: 'ERP & Business Management Systems',
        description:
          'Integrated resource planning modules covering finance, inventory, procurement, human resources, and executive analytics.'
      },
      {
        title: 'API Development & Integration',
        description:
          'Secure RESTful and event-driven interfaces connecting internal software with payment gateways, legacy databases, and third-party services.'
      }
    ]
  },
  {
    id: 'digital-solutions',
    number: 'CATEGORY 02 · DIGITAL SOLUTIONS',
    title: 'Digital Solutions',
    subtitle:
      'Public-facing digital flagships, transactional commerce engines, and structured digital transformation programs.',
    icon: Globe,
    services: [
      {
        title: 'Website Development',
        description:
          'Authoritative corporate, hospitality, and institutional websites designed for speed, accessibility, and clear brand representation.'
      },
      {
        title: 'E-Commerce Platforms',
        description:
          'End-to-end digital storefronts featuring catalog management, order orchestration, and reliable checkout workflows.'
      },
      {
        title: 'Booking & Ordering Systems',
        description:
          'Real-time reservation, scheduling, and service ordering engines built for hospitality, logistics, and service enterprises.'
      },
      {
        title: 'Digital Business Transformation',
        description:
          'Structured modernization roadmaps transitioning manual paper-based workflows into auditable digital operations.'
      }
    ]
  },
  {
    id: 'technology-infrastructure',
    number: 'CATEGORY 03 · TECHNOLOGY INFRASTRUCTURE',
    title: 'Technology Infrastructure',
    subtitle:
      'Dependable physical, network, and cybersecurity foundations ensuring operational continuity and data protection.',
    icon: Server,
    services: [
      {
        title: 'Hardware-Enabled Services',
        description:
          'Integration of enterprise computing hardware, point-of-sale terminals, biometric systems, and operational peripherals.'
      },
      {
        title: 'Networking Services',
        description:
          'Structured LAN/WAN architecture, enterprise routing, wireless coverage engineering, and resilient multi-site connectivity.'
      },
      {
        title: 'IT Infrastructure',
        description:
          'Server deployment, virtualization, structured storage, and hybrid cloud environments built for predictable uptime.'
      },
      {
        title: 'Technical Support & Maintenance',
        description:
          'Proactive system monitoring, preventative maintenance, diagnostics, and dedicated SLA-backed engineering support.'
      },
      {
        title: 'Cybersecurity Solutions',
        description:
          'Access governance, network hardening, backup resilience, and vulnerability mitigation protecting institutional assets.'
      }
    ]
  },
  {
    id: 'marketing-creative',
    number: 'CATEGORY 04 · MARKETING & CREATIVE',
    title: 'Marketing & Creative',
    subtitle:
      'Cohesive visual identity systems and strategic digital communications aligned with enterprise positioning.',
    icon: Sparkles,
    services: [
      {
        title: 'Digital Marketing',
        description:
          'Data-informed digital presence management, search visibility, and audience engagement strategies for growing organizations.'
      },
      {
        title: 'Advertising Campaigns',
        description:
          'Targeted multi-channel campaign planning and execution designed to communicate clear institutional value.'
      },
      {
        title: 'Graphic Design',
        description:
          'Editorial layouts, corporate publications, environmental signage, and high-precision visual communication assets.'
      },
      {
        title: 'Branding & Creative Production',
        description:
          'Comprehensive brand identity systems, design guidelines, and executive media production.'
      }
    ]
  },
  {
    id: 'ai-innovation',
    number: 'CATEGORY 05 · AI & INNOVATION',
    title: 'AI & Innovation',
    subtitle:
      'Applied artificial intelligence, intelligent workflow automation, and forward-looking research & development.',
    icon: Cpu,
    services: [
      {
        title: 'AI-Powered Solutions',
        description:
          'Practical machine learning and natural-language tools integrated directly into enterprise decision and support workflows.'
      },
      {
        title: 'Intelligent Automation',
        description:
          'Automated document processing, reconciliation pipelines, and rule-assisted operational workflows reducing repetitive load.'
      },
      {
        title: 'Research & Development',
        description:
          'Structured prototyping, feasibility engineering, and domain-specific R&D tailored to emerging regional challenges.'
      },
      {
        title: 'Emerging Technology Solutions',
        description:
          'Evaluated adoption of modern distributed architectures, telemetry, and next-generation enterprise tooling.'
      }
    ]
  }
];

interface CaseStudyProject {
  id: string;
  number: string;
  title: string;
  client: string;
  category: string;
  status: string;
  imageUrl: string;
  context: string;
  scope: string[];
}

const CASE_STUDIES: CaseStudyProject[] = [
  {
    id: 'yeabsira-hotel',
    number: 'PROJECT 01',
    title: 'Yeabsira Hotel Website Development',
    client: 'Yeabsira Hotel',
    category: 'Hospitality / Web Platform',
    status: 'Deployed & Verified',
    imageUrl: 'https://i.postimg.cc/kG2gfvbw/Screenshot-2026-11-26-013329.png',
    context:
      'Yeabsira Hotel required an authoritative, responsive digital presence capable of presenting accommodation offerings, hospitality amenities, and direct guest inquiry pathways with clarity across desktop and mobile devices.',
    scope: [
      'Responsive hospitality web platform architecture and UI engineering',
      'Structured room showcase, amenities presentation, and guest inquiry flows',
      'Mobile-first performance optimization and search-ready semantic markup',
      'Production deployment and ongoing technical stewardship'
    ]
  },
  {
    id: 'damene-balcha-trading',
    number: 'PROJECT 02',
    title: 'Damene Balcha General Trading Website',
    client: 'Damene Balcha General Trading',
    category: 'International Trade / Web Platform',
    status: 'Deployed & Verified',
    imageUrl: 'https://i.postimg.cc/8c7ztm6P/Screenshot-2026-11-26-013425.png',
    context:
      'Damene Balcha General Trading sought a structured corporate web platform to communicate its commercial trading operations, product sectors, and institutional credibility to domestic and international partners.',
    scope: [
      'Corporate web platform design and responsive frontend implementation',
      'Structured presentation of trading divisions, sourcing capabilities, and company profile',
      'Direct commercial inquiry routing and multi-device compatibility',
      'Production hosting configuration and security hardening'
    ]
  }
];

interface InsightArticle {
  id: string;
  category: string;
  title: string;
  readTime: string;
  date: string;
  summary: string;
  sections: { heading: string; paragraphs: string[] }[];
}

const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: 'extreme-wisdom-enterprise-architecture',
    category: 'Enterprise Architecture',
    title: 'Designing Enterprise Systems for Generational Continuity',
    readTime: '6 min read',
    date: '2026 Briefing',
    summary:
      'Why separating core domain logic, enforcing clean API boundaries, and prioritizing documentation prevent costly platform rewrites as organizations scale.',
    sections: [
      {
        heading: 'The Cost of Fragmented Software Adoption',
        paragraphs: [
          'Growing enterprises frequently accumulate disconnected tools—one spreadsheet for inventory, a separate ledger for finance, and isolated portals for customer inquiries. Over time, reconciling information across these boundaries consumes leadership bandwidth and introduces operational blind spots.',
          'At ExSofós System GEN, our architectural philosophy begins with coherence: designing modular systems where data flows predictably between departments while preserving clear ownership and auditability.'
        ]
      },
      {
        heading: 'Principles of Enduring System Design',
        paragraphs: [
          'Every resilient platform relies on explicit data schemas, well-versioned APIs, and strict separation between presentation layers and core business rules. When these foundations are established early, an organization can introduce new mobile interfaces or analytical modules without destabilizing daily operations.'
        ]
      }
    ]
  },
  {
    id: 'security-first-governance',
    category: 'Cybersecurity',
    title: 'Security-First Engineering in Institutional Software Delivery',
    readTime: '5 min read',
    date: '2026 Briefing',
    summary:
      'Integrating role-based access control, encrypted transport, and auditable operational logs from the initial architectural blueprint.',
    sections: [
      {
        heading: 'Security as an Architectural Baseline',
        paragraphs: [
          'Treating cybersecurity as a final checklist item prior to launch leaves institutional data exposed. Security-first engineering embeds least-privilege access controls, input validation, and credential isolation directly into the development lifecycle.',
          'By pairing application-level safeguards with hardened network and server infrastructure, organizations protect both operational continuity and stakeholder trust.'
        ]
      }
    ]
  },
  {
    id: 'erp-clarity-digital-operations',
    category: 'Digital Operations',
    title: 'Transitioning from Manual Ledgers to Unified ERP Workflows',
    readTime: '7 min read',
    date: '2026 Briefing',
    summary:
      'A practical framework for digitizing procurement, inventory, and executive reporting without disrupting active business operations.',
    sections: [
      {
        heading: 'Phased Operational Digitization',
        paragraphs: [
          'Successful ERP implementation respects the realities of daily staff workflows. Rather than imposing abrupt, unintuitive interfaces, human-centered enterprise engineering maps existing approvals and exception paths before introducing automated validation and real-time dashboards.'
        ]
      }
    ]
  },
  {
    id: 'applied-ai-operational-rigor',
    category: 'Applied AI',
    title: 'Applied AI Where It Earns Its Place: Practical Automation',
    readTime: '5 min read',
    date: '2026 Briefing',
    summary:
      'Evaluating intelligent automation through the lens of reliability, human oversight, and measurable reduction in repetitive administrative effort.',
    sections: [
      {
        heading: 'Substance Over Hype in Enterprise AI',
        paragraphs: [
          'Artificial intelligence delivers genuine institutional value when anchored to clean operational data and clear human governance. Document classification, anomaly detection, and structured knowledge retrieval thrive when built atop well-architected enterprise databases.'
        ]
      }
    ]
  },
  {
    id: 'api-integration-discipline',
    category: 'Engineering',
    title: 'API Integration Discipline for Connected Digital Ecosystems',
    readTime: '4 min read',
    date: '2026 Briefing',
    summary:
      'How structured contracts, idempotent transactions, and clear error handling keep interconnected platforms reliable.',
    sections: [
      {
        heading: 'Predictable Communication Between Systems',
        paragraphs: [
          'Modern enterprises rarely rely on a single standalone application. Whether integrating web booking portals with back-office accounting or connecting mobile field tools to central databases, disciplined API engineering ensures every transaction is traceable and recoverable.'
        ]
      }
    ]
  },
  {
    id: 'technology-stewardship-leadership',
    category: 'Leadership',
    title: 'Executive Technology Stewardship: Asking Better Questions',
    readTime: '5 min read',
    date: '2026 Briefing',
    summary:
      'How executive leaders can evaluate software investments based on maintainability, data ownership, and long-term operational alignment.',
    sections: [
      {
        heading: 'Evaluating Long-Term Value',
        paragraphs: [
          'Sound technology leadership looks beyond initial launch aesthetics to ask foundational questions: Who owns the underlying data? How is the system supported after deployment? Can the architecture adapt as the organization expands? Extreme Wisdom means answering these questions before writing the first line of production code.'
        ]
      }
    ]
  }
];

interface TalentDiscipline {
  id: string;
  title: string;
  summary: string;
  location: string;
  postedDate: string;
  keyResponsibilities: string[];
  requirements: string[];
  focusAreas: string[];
}

const TALENT_DISCIPLINES: TalentDiscipline[] = [
  {
    id: 'Engineering',
    title: 'Engineering',
    summary:
      'Full-stack software engineers, mobile developers, and ERP systems architects building reliable, maintainable enterprise applications.',
    location: 'Addis Ababa · Remote · Hybrid',
    postedDate: 'Dec 01, 2026',
    keyResponsibilities: [
      'Architect, develop, and maintain full-stack web, Android, and modular ERP applications with clean, documented code.',
      'Design normalized relational database schemas and secure RESTful APIs supporting multi-branch enterprise workflows.',
      'Participate in peer code reviews, automated testing, and technical architecture scoping across client engagements.'
    ],
    requirements: [
      'Demonstrated proficiency in TypeScript, React, Node.js, or modern mobile/backend engineering stacks.',
      'Strong understanding of relational databases, API security, and version-controlled collaborative workflows.',
      'Commitment to thorough documentation, predictable delivery, and disciplined problem-solving.'
    ],
    focusAreas: ['TypeScript & React', 'Backend & APIs', 'Android Platforms', 'ERP Architecture']
  },
  {
    id: 'Infrastructure & Security',
    title: 'Infrastructure & Security',
    summary:
      'Systems engineers, networking specialists, and security practitioners safeguarding uptime, connectivity, and institutional data.',
    location: 'Addis Ababa · Remote · Hybrid',
    postedDate: 'Dec 01, 2026',
    keyResponsibilities: [
      'Design, deploy, and administer enterprise server environments, structured LAN/WAN networks, and hybrid cloud infrastructure.',
      'Implement role-based access controls, backup verification protocols, and system hardening across client deployments.',
      'Provide proactive diagnostics, preventative maintenance, and structured technical support.'
    ],
    requirements: [
      'Hands-on experience with Linux/Windows server administration, enterprise networking, and hardware-enabled environments.',
      'Practical knowledge of cybersecurity best practices, TLS/SSL governance, and disaster recovery planning.',
      'Methodical troubleshooting discipline and clear operational reporting.'
    ],
    focusAreas: ['Networking Services', 'Server & Cloud Ops', 'Cybersecurity', 'Hardware Integration']
  },
  {
    id: 'Product & Experience',
    title: 'Product & Experience',
    summary:
      'UI/UX designers and brand systems specialists crafting clear, accessible, and human-centered digital interfaces.',
    location: 'Addis Ababa · Remote · Hybrid',
    postedDate: 'Dec 01, 2026',
    keyResponsibilities: [
      'Translate complex enterprise workflows into intuitive, accessible wireframes, design systems, and responsive user interfaces.',
      'Collaborate closely with engineering leads to maintain visual fidelity, typography hierarchy, and usability standards.',
      'Produce cohesive brand identity assets and editorial layouts aligned with institutional positioning.'
    ],
    requirements: [
      'Strong portfolio demonstrating structured UI/UX design, design systems thinking, and responsive layout mastery.',
      'Proficiency in modern interface design tools and understanding of frontend implementation constraints.',
      'Attention to typographic clarity, accessibility, and restrained enterprise aesthetics.'
    ],
    focusAreas: ['Enterprise UI/UX', 'Design Systems', 'Brand Identity', 'Accessibility']
  },
  {
    id: 'Business & Delivery',
    title: 'Business & Delivery',
    summary:
      'Technical project coordinators, business analysts, and client advisors ensuring disciplined execution from scoping to handover.',
    location: 'Addis Ababa · Remote · Hybrid',
    postedDate: 'Dec 01, 2026',
    keyResponsibilities: [
      'Facilitate stakeholder discovery sessions to document functional requirements, scope milestones, and governance criteria.',
      'Coordinate cross-functional delivery schedules between software, infrastructure, and client operational teams.',
      'Prepare structured handover documentation, user training guides, and post-deployment review briefings.'
    ],
    requirements: [
      'Experience in software project coordination, business systems analysis, or enterprise client advisory.',
      'Exceptional written and verbal communication skills in English and Amharic.',
      'Analytical rigor, accountability, and commitment to transparent milestone governance.'
    ],
    focusAreas: ['Requirements Analysis', 'Milestone Governance', 'Client Advisory', 'Documentation']
  }
];

const YouTubeVideoPlayer: React.FC<{
  video: EndorsementVideo;
  autoplayOnClick?: boolean;
}> = ({ video, autoplayOnClick = true }) => {
  const [isPlaying, setIsPlaying] = useState(!autoplayOnClick);
  const thumbnailUrl = `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;

  const embedSrc = useMemo(() => {
    const params = new URLSearchParams({
      rel: '0',
      modestbranding: '1',
      playsinline: '1',
      enablejsapi: '1'
    });
    if (autoplayOnClick) {
      params.set('autoplay', '1');
    }
    return `https://www.youtube-nocookie.com/embed/${video.youtubeId}?${params.toString()}`;
  }, [video.youtubeId, autoplayOnClick]);

  return (
    <div className="relative w-full aspect-video bg-[#073321] border border-[#DCE6DF] rounded-2xl overflow-hidden group">
      {!isPlaying ? (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Play ${video.title}`}
          className="relative w-full h-full block text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#073321]"
        >
          <img
            src={thumbnailUrl}
            alt={video.title}
            loading="lazy"
            className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-[#073321]/35 group-hover:bg-[#073321]/20 transition-colors" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white text-[#073321] flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-105">
              <Play className="w-6 h-6 fill-[#073321] ml-0.5" />
            </div>
            <span className="mt-4 rounded-xl bg-[#073321]/90 text-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] border border-white/15">
              Play Verified Interview
            </span>
          </div>
        </button>
      ) : (
        <iframe
          className="w-full h-full border-0"
          src={embedSrc}
          title={video.title}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      )}
    </div>
  );
};

// ============================================================================
// GLOBAL HEADER & FOOTER COMPONENTS
// ============================================================================

const GlobalHeader: React.FC<{
  currentPath: PageRoute;
  onNavigate: (path: PageRoute) => void;
}> = ({ currentPath, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (path: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white">
      {/* Top Announcement Bar */}
      <div className="bg-[#073321] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-[10px] sm:text-[11px] tracking-[0.16em] uppercase font-medium">
          <span className="truncate">{BRAND.announcementLeft}</span>
          <span className="hidden md:inline text-[#EAF2ED]/85 shrink-0">
            {BRAND.announcementRight}
          </span>
        </div>
      </div>

      {/* Main Sticky White Navigation */}
      <div
        className={`bg-white/95 backdrop-blur-xs border-b transition-all duration-300 ${
          scrolled ? 'border-[#DCE6DF] shadow-xs py-2' : 'border-[#DCE6DF] py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Official Responsive Logo (Extra-Large Scale Sized Placeholder) */}
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center text-left focus:outline-none cursor-pointer shrink-0 group py-0.5"
            aria-label="ExSofós System GEN Home"
          >
            {/* Mobile View Logo (< 640px) */}
            <img
              src={BRAND.logoMobileUrl}
              alt="ExSofós System GEN Official Logo"
              className="block sm:hidden h-[72px] w-auto max-w-[240px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
            {/* Tablet & Desktop View Logo (>= 640px) */}
            <img
              src={BRAND.logoDesktopUrl}
              alt="ExSofós System GEN Official Logo"
              className="hidden sm:block h-[76px] md:h-[84px] lg:h-[92px] w-auto max-w-[340px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNav(item.path)}
                  className={`relative py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#073321] font-semibold'
                      : 'text-[#14231C]/80 hover:text-[#073321]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#073321] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right-Side CTA (Half-Curved Four Directions) + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleNav('/contact')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#073321] hover:bg-[#0B442D] text-white text-xs sm:text-[13px] font-medium px-4 sm:px-5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 shadow-2xs cursor-pointer group"
            >
              <span>Schedule Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="xl:hidden p-2.5 rounded-xl border border-[#DCE6DF] text-[#14231C] hover:border-[#073321] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-[#DCE6DF] bg-white">
            <nav
              aria-label="Mobile Navigation"
              className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col divide-y divide-[#DCE6DF]/60"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => handleNav(item.path)}
                    className={`py-3.5 text-left text-sm flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'text-[#073321] font-semibold'
                        : 'text-[#14231C]/85 font-medium'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 text-[#789284]" />
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

const SocialPlatformIcon: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'w-4 h-4'
}) => {
  switch (name) {
    case 'Instagram':
      return <Instagram className={className} />;
    case 'YouTube':
      return <Youtube className={className} />;
    case 'Telegram':
      return <Send className={className} />;
    case 'TikTok':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      );
    case 'X':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
          <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
        </svg>
      );
    default:
      return <Globe className={className} />;
  }
};

const GlobalFooter: React.FC<{
  onNavigate: (path: PageRoute) => void;
  onOpenPolicyModal: (policy: 'security' | 'governance' | 'privacy') => void;
}> = ({ onNavigate, onOpenPolicyModal }) => {
  return (
    <footer className="relative overflow-hidden bg-[#073321] text-white border-t border-white/10">
      {/* Rotating 3D Global Network Motion Canvas */}
      <RotatingGlobalNetworkCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Logo, Short Company Description, Icon-Only Social Links */}
          <div className="lg:col-span-4 space-y-6">
            <div className="inline-flex items-center gap-3.5">
              {/* Light background badge preserves original logo colors & proportions */}
              <div className="bg-white p-2.5 rounded-xl border border-white/20">
                <img
                  src={BRAND.logoMobileUrl}
                  alt="ExSofós System GEN"
                  className="h-11 w-auto object-contain"
                />
              </div>
              <div>
                <p className="text-base font-semibold tracking-tight text-white">
                  ExSofós System GEN
                </p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#EAF2ED]/75 mt-0.5">
                  Extreme Wisdom in Enterprise Tech
                </p>
              </div>
            </div>

            <p className="text-sm text-[#EAF2ED]/85 leading-relaxed max-w-sm">
              Enterprise software engineering, ERP ecosystems, digital platforms, technology infrastructure, and applied AI engineered with discipline in Wolaita Sodo, Ethiopia.
            </p>

            {/* Official Social Links — Icons Alone Without Platform Name or Frame */}
            <div className="flex items-center gap-5 pt-1">
              {BRAND.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`ExSofós System GEN on ${social.name}`}
                  title={`${social.name} (${social.handle})`}
                  className="text-[#EAF2ED]/85 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                >
                  <SocialPlatformIcon name={social.name} className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Core Practices */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EAF2ED]/65">
              Core Practices
            </h3>
            <ul className="space-y-3 text-sm text-[#EAF2ED]/90">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Software & ERP Engineering
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Digital & E-Commerce
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Infrastructure & Security
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  AI & R&D
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EAF2ED]/65">
              Company
            </h3>
            <ul className="space-y-3 text-sm text-[#EAF2ED]/90">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  About ExSofós
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/case-studies')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Case Studies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/endorsements')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Client Perspectives
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/insights')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Insights
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/careers')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Careers
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Enterprise Desk */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EAF2ED]/65">
              Enterprise Desk
            </h3>
            <ul className="space-y-3 text-sm text-[#EAF2ED]/90">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#789284] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#EAF2ED]/60">
                    Corporate & Support Desk
                  </span>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="hover:underline break-all"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#789284] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <a href="tel:+251958753308" className="block hover:underline">
                    +251 958 753 308
                  </a>
                  <a href="tel:+251928808281" className="block hover:underline">
                    +251 928 808 281
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#789284] shrink-0 mt-0.5" />
                <span>{BRAND.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Governance Links */}
        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EAF2ED]/80">
          <p>© 2026 ExSofós System GEN. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenPolicyModal('security')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Security Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicyModal('governance')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Service Governance
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicyModal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy & Data Protection
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ============================================================================
// PAGE 01 — OVERVIEW (/)
// ============================================================================

const OverviewPage: React.FC<{ onNavigate: (path: PageRoute) => void }> = ({ onNavigate }) => {
  return (
    <div>
      {/* SECTION 1: HERO */}
      <section className="relative bg-white border-b border-[#DCE6DF] overflow-hidden">
        {/* Subtle Tech Architectural Grid Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'radial-gradient(#DCE6DF 1px, transparent 1px)',
            backgroundSize: '28px 28px'
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6 space-y-7">
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#DCE6DF] bg-[#F7FAF8] px-3.5 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#073321] animate-pulse" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#073321]">
                  ExSofós System GEN · Enterprise Practice
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-light tracking-tight text-[#14231C] leading-[1.1]">
                Technology that works for your business.
              </h1>

              <p className="text-base sm:text-lg text-[#14231C]/80 leading-relaxed max-w-xl font-normal">
                ExSofós System GEN designs, engineers, and maintains dependable enterprise software, ERP platforms, digital ecosystems, and secure technology infrastructure for organizations seeking clarity and operational longevity.
              </p>

              {/* Primary & Secondary CTAs (Half-Curved Four Directions) */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#073321] hover:bg-[#0B442D] text-white text-sm font-medium px-6 py-3.5 transition-all duration-200 hover:-translate-y-0.5 shadow-xs cursor-pointer group"
                >
                  <span>Talk to our team</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-white hover:bg-[#F7FAF8] text-[#14231C] border border-[#DCE6DF] hover:border-[#073321] text-sm font-medium px-6 py-3.5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Explore our services</span>
                </button>
              </div>

              {/* Three Small Trust Indicators */}
              <div className="pt-6 border-t border-[#DCE6DF] grid grid-cols-3 gap-4 max-w-lg">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#073321] shrink-0" />
                  <span className="text-xs font-medium text-[#14231C]">Security-first</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#073321] shrink-0" />
                  <span className="text-xs font-medium text-[#14231C]">Integrated</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#073321] shrink-0" />
                  <span className="text-xs font-medium text-[#14231C]">Human-centered</span>
                </div>
              </div>
            </div>

            {/* Right Column: Visual + Overlapping Caption Card */}
            <div className="lg:col-span-6 pb-0 sm:pb-6">
              <EnterpriseHeroVisual onNavigate={onNavigate} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHO WE ARE */}
      <section className="bg-[#F7FAF8] border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <RevealSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
                  WHO WE ARE
                </p>
                <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#14231C] leading-[1.18]">
                  Rooted in Extreme Wisdom. Built for Execution.
                </h2>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <p className="text-base text-[#14231C]/80 leading-relaxed">
                  Combining the Greek concept of <em>Sophos</em> (wisdom) with <em>Ex</em> (excess and extremity), ExSofós System GEN approaches enterprise technology with rigorous analytical depth and disciplined execution.
                </p>
                <p className="text-base text-[#14231C]/80 leading-relaxed">
                  Headquartered in Wolaita Sodo, Ethiopia, we partner with institutions and commercial enterprises to replace fragmented processes with structured, scalable digital foundations.
                </p>
              </div>
            </div>

            {/* Four Navigation Cards (Half-Curved Four Directions) */}
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  label: '01',
                  title: 'Our Services',
                  desc: 'Five integrated enterprise practices spanning software, digital platforms, infrastructure, creative, and AI.',
                  path: '/services' as PageRoute
                },
                {
                  label: '02',
                  title: 'About ExSofós',
                  desc: 'Discover the philosophical meaning behind ExSofós System GEN, our vision, mission, and operating values.',
                  path: '/about' as PageRoute
                },
                {
                  label: '03',
                  title: 'Portfolio',
                  desc: 'Inspect documented institutional web platforms delivered for hospitality and international trade clients.',
                  path: '/case-studies' as PageRoute
                },
                {
                  label: '04',
                  title: 'Client Stories',
                  desc: 'Watch verified client video interviews and read leadership perspectives on disciplined execution.',
                  path: '/endorsements' as PageRoute
                }
              ].map((card) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => onNavigate(card.path)}
                  className="bg-white border border-[#DCE6DF] hover:border-[#073321] rounded-2xl p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-sm flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold tracking-[0.16em] text-[#789284]">
                        {card.label}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#789284] group-hover:text-[#073321] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#14231C] mt-4">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#14231C]/75 leading-relaxed mt-2.5">
                      {card.desc}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#073321]">
                    Explore
                  </span>
                </button>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* SECTION 3: WHAT WE DO (SPLIT LAYOUT + CIRCULAR OPERATING SYSTEM ILLUSTRATION) */}
      <section className="bg-white border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <RevealSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              {/* Circular Illustration */}
              <div className="lg:col-span-6 order-2 lg:order-1">
                <ExSofosOperatingSystemDiagram />
              </div>

              {/* Narrative Introduction */}
              <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
                  WHAT WE DO · ENTERPRISE OPERATING MODEL
                </p>
                <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#14231C] leading-[1.18]">
                  Cohesive systems engineered across every operational layer.
                </h2>
                <p className="text-base text-[#14231C]/80 leading-relaxed">
                  Rather than delivering isolated software fragments, ExSofós System GEN approaches technology as a unified operating system—connecting back-office ERP logic, public digital platforms, underlying hardware and security infrastructure, and applied intelligence.
                </p>

                <div className="space-y-3.5 pt-2">
                  {[
                    'Custom Software, Web & Android Applications, and Modular ERP Systems',
                    'E-Commerce, Booking Engines, and Institutional Web Platforms',
                    'IT Infrastructure, Hardware-Enabled Services, and Cybersecurity',
                    'Applied AI, Intelligent Automation, and Forward R&D'
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-[#073321] shrink-0 mt-1" />
                      <span className="text-sm text-[#14231C]/85">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#073321] hover:text-[#14231C] border-b border-[#073321] pb-1 cursor-pointer group"
                  >
                    <span>View full capability architecture</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* SECTION 4: CLIENT INTERVIEWS */}
      <section className="bg-[#EAF2ED]/60 border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <RevealSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
                  CLIENT PERSPECTIVES
                </p>
                <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#14231C] leading-[1.18]">
                  Verified Client Interviews & Executive Perspectives.
                </h2>
                <p className="text-base text-[#14231C]/80 leading-relaxed">
                  Direct recorded conversations with organizational stakeholders who have collaborated with ExSofós System GEN on operational software and digital platform delivery.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/endorsements')}
                    className="inline-flex items-center gap-2.5 rounded-xl bg-[#073321] hover:bg-[#0B442D] text-white text-sm font-medium px-5 py-3 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group"
                  >
                    <span>Explore client perspectives</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-white border border-[#DCE6DF] rounded-2xl p-4 sm:p-5 shadow-2xs">
                  <YouTubeVideoPlayer video={ENDORSEMENT_VIDEOS[0]} />
                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-[#DCE6DF]">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#789284]">
                        {ENDORSEMENT_VIDEOS[0].label}
                      </span>
                      <p className="text-sm font-medium text-[#14231C] mt-0.5">
                        {ENDORSEMENT_VIDEOS[0].title}
                      </p>
                    </div>
                    <a
                      href={ENDORSEMENT_VIDEOS[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#073321] hover:underline shrink-0"
                    >
                      <span>YouTube</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* SECTION 5: EXECUTIVE ENDORSEMENTS (TRANSPARENT PLACEHOLDER PER STRICT INTEGRITY RULES) */}
      <section className="bg-white border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <RevealSection>
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
                VERIFICATION & GOVERNANCE
              </p>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#14231C] mt-3">
                Trusted by Operational Leaders.
              </h2>
            </div>

            <div className="mt-10 bg-[#F7FAF8] border border-[#DCE6DF] rounded-2xl p-8 sm:p-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2.5 max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#073321]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Editorial Verification Standard</span>
                  </div>
                  <p className="text-base text-[#14231C]/85 leading-relaxed">
                    ExSofós System GEN publishes written executive statements strictly following formal written client authorization. Verified written endorsements will be published here upon completion of client governance sign-off.
                  </p>
                  <p className="text-sm text-[#789284]">
                    In the interim, verified video interviews and live deployed client platforms are available for direct inspection.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onNavigate('/endorsements')}
                    className="px-4 py-2.5 rounded-xl bg-white border border-[#DCE6DF] hover:border-[#073321] text-xs font-semibold uppercase tracking-[0.14em] text-[#073321] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                  >
                    Watch Video Interviews
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/case-studies')}
                    className="px-4 py-2.5 rounded-xl bg-white border border-[#DCE6DF] hover:border-[#073321] text-xs font-semibold uppercase tracking-[0.14em] text-[#073321] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                  >
                    View Live Projects
                  </button>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* SECTION 6: FINAL CTA */}
      <section className="bg-[#EAF2ED] border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <RevealSection>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#073321]">
                  INITIATE AN ENGAGEMENT
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-light tracking-tight text-[#14231C] leading-tight">
                  Ready to digitize your operations?
                </h2>
                <p className="text-base text-[#14231C]/80">
                  Engage directly with our enterprise engineering desk in Wolaita Sodo to scope your platform, ERP, or infrastructure requirements.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#073321] hover:bg-[#0B442D] text-white text-sm font-medium px-6 py-3.5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group"
                >
                  <span>Start a conversation</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/case-studies')}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-white hover:bg-[#F7FAF8] text-[#14231C] border border-[#DCE6DF] hover:border-[#073321] text-sm font-medium px-6 py-3.5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group"
                >
                  <span>Inspect case studies</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// PAGE 02 — ABOUT US (/about)
// ============================================================================

const AboutPage: React.FC<{ onNavigate: (path: PageRoute) => void }> = ({ onNavigate }) => {
  return (
    <div>
      {/* Editorial Dark-Green Hero */}
      <section className="bg-[#073321] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <div className="max-w-3xl space-y-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EAF2ED]/75">
              ABOUT EXSOFÓS SYSTEM GEN
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-light tracking-tight text-white leading-[1.12]">
              The meaning behind ExSofós System GEN.
            </h1>
            <p className="text-base sm:text-lg text-[#EAF2ED]/85 leading-relaxed font-normal">
              Every element of our name reflects an intentional commitment to architectural depth, structural coherence, and generational continuity in enterprise technology.
            </p>
          </div>
        </div>
      </section>

      {/* Etymology Breakdown: ExSofós · System · GEN */}
      <section className="bg-white border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <RevealSection>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="border border-[#DCE6DF] rounded-2xl bg-[#F7FAF8] p-8 space-y-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
                  01 · EX + SOPHOS
                </span>
                <h2 className="text-2xl font-light text-[#14231C]">ExSofós</h2>
                <p className="text-sm text-[#14231C]/80 leading-relaxed">
                  Derived from the classical Greek word <strong>“Sophos”</strong> (wisdom) paired with the prefix <strong>“Ex”</strong> (signifying excess, depth, and extremity). Together, ExSofós embodies <em>Extreme Wisdom</em>—the discipline of solving complex organizational challenges through clear foresight rather than superficial patches.
                </p>
              </div>

              <div className="border border-[#DCE6DF] rounded-2xl bg-[#F7FAF8] p-8 space-y-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
                  02 · STRUCTURED COHERENCE
                </span>
                <h2 className="text-2xl font-light text-[#14231C]">System</h2>
                <p className="text-sm text-[#14231C]/80 leading-relaxed">
                  Technology only creates institutional leverage when its components operate as an integrated whole. <strong>System</strong> represents our commitment to connecting software, data governance, hardware, and human workflows into a predictable, auditable architecture.
                </p>
              </div>

              <div className="border border-[#DCE6DF] rounded-2xl bg-[#F7FAF8] p-8 space-y-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
                  03 · GENERATION & LONGEVITY
                </span>
                <h2 className="text-2xl font-light text-[#14231C]">GEN</h2>
                <p className="text-sm text-[#14231C]/80 leading-relaxed">
                  <strong>GEN</strong> signifies both the generation of transformative digital capabilities and engineering built to endure across generations of enterprise growth—ensuring institutions are never locked into brittle or obsolete foundations.
                </p>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Company Philosophy, Vision & Mission (Alternating Pale Sage Section) */}
      <section className="bg-[#EAF2ED]/60 border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 space-y-16">
          <RevealSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
                  COMPANY PHILOSOPHY
                </p>
                <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#14231C] mt-3 leading-[1.18]">
                  Precision over noise. Execution over promises.
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-4 text-base text-[#14231C]/85 leading-relaxed">
                <p>
                  Operating from Wolaita Sodo, South Ethiopia, ExSofós System GEN was established to bridge the gap between ambitious organizational goals and disciplined enterprise software engineering.
                </p>
                <p>
                  We believe great enterprise systems are quiet, dependable, and transparent. They empower teams to focus on strategic decisions while routine workflows, security controls, and reporting operate seamlessly beneath the surface.
                </p>
              </div>
            </div>
          </RevealSection>

          <RevealSection delay={100}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#DCE6DF]">
              <div className="bg-white border border-[#DCE6DF] rounded-2xl p-8 sm:p-10 space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#073321]">
                  OUR VISION
                </p>
                <h3 className="text-2xl font-light text-[#14231C]">
                  A benchmark for architectural wisdom and institutional trust.
                </h3>
                <p className="text-sm sm:text-base text-[#14231C]/80 leading-relaxed">
                  To be recognized as a premier enterprise technology partner in Ethiopia and the wider region—setting the standard for resilient software engineering, secure digital transformation, and principled technical stewardship.
                </p>
              </div>

              <div className="bg-white border border-[#DCE6DF] rounded-2xl p-8 sm:p-10 space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#073321]">
                  OUR MISSION
                </p>
                <h3 className="text-2xl font-light text-[#14231C]">
                  Delivering technology that earns its place every day.
                </h3>
                <p className="text-sm sm:text-base text-[#14231C]/80 leading-relaxed">
                  To design, build, and support integrated software, ERP, digital platform, infrastructure, and AI solutions that simplify operational complexity, safeguard institutional data, and create lasting economic opportunity.
                </p>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Core Operating Values (4 Cards) */}
      <section className="bg-white border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <RevealSection>
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
                CORE OPERATING VALUES
              </p>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#14231C] mt-3">
                Four pillars governing every system we ship.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  num: '01',
                  title: 'Innovation',
                  icon: Cpu,
                  desc: 'Applying research, modern software architectures, and intelligent automation where they deliver measurable operational clarity.'
                },
                {
                  num: '02',
                  title: 'Security',
                  icon: ShieldCheck,
                  desc: 'Enforcing defense-in-depth, strict access governance, and data protection from the earliest architectural blueprint.'
                },
                {
                  num: '03',
                  title: 'Scalability',
                  icon: Layers,
                  desc: 'Structuring modular databases, APIs, and infrastructure that expand gracefully alongside organizational growth.'
                },
                {
                  num: '04',
                  title: 'Human-Centered',
                  icon: Users,
                  desc: 'Designing clear, intuitive interfaces and dependable workflows that respect the people who operate them daily.'
                }
              ].map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.title}
                    className="border border-[#DCE6DF] rounded-2xl bg-[#F7FAF8] p-7 flex flex-col justify-between hover:border-[#073321] transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-[0.16em] text-[#789284]">
                          {val.num}
                        </span>
                        <Icon className="w-5 h-5 text-[#073321]" />
                      </div>
                      <h3 className="text-xl font-semibold text-[#14231C] mt-6">
                        {val.title}
                      </h3>
                      <p className="text-sm text-[#14231C]/80 leading-relaxed mt-3">
                        {val.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Bottom Engagement Strip */}
      <section className="bg-[#F7FAF8] border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-light text-[#14231C]">
              Explore how our operating values translate into practice.
            </h3>
            <p className="text-sm text-[#14231C]/75 mt-1">
              Review our five service capabilities or initiate a direct consultation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="px-5 py-3 rounded-xl bg-white border border-[#DCE6DF] hover:border-[#073321] text-sm font-medium text-[#14231C] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              Our Capabilities
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-5 py-3 rounded-xl bg-[#073321] hover:bg-[#0B442D] text-white text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 cursor-pointer inline-flex items-center gap-2"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// PAGE 03 — CAPABILITIES (/services)
// ============================================================================

const CapabilitiesPage: React.FC<{
  onNavigate: (path: PageRoute, preselectedService?: string) => void;
}> = ({ onNavigate }) => {
  const [activeCat, setActiveCat] = useState<string>('all');

  const visibleCategories = useMemo(() => {
    if (activeCat === 'all') return CAPABILITY_CATEGORIES;
    return CAPABILITY_CATEGORIES.filter((c) => c.id === activeCat);
  }, [activeCat]);

  return (
    <div>
      {/* Header Section */}
      <section className="bg-white border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
              CAPABILITIES & PRACTICES
            </p>
            <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-[#14231C] leading-[1.12]">
              Comprehensive Enterprise Technology Services.
            </h1>
            <p className="text-base sm:text-lg text-[#14231C]/80 leading-relaxed">
              Structured across five specialized practices to take organizations from foundational architecture and custom software engineering to secure deployment and intelligent automation.
            </p>
          </div>

          {/* Functional Category Filter Bar (Half-Curved Four Directions) */}
          <div className="mt-10 pt-6 border-t border-[#DCE6DF] flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setActiveCat('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                activeCat === 'all'
                  ? 'bg-[#073321] text-white border-[#073321]'
                  : 'bg-[#F7FAF8] text-[#14231C] border-[#DCE6DF] hover:border-[#073321]'
              }`}
            >
              All 5 Practices (23)
            </button>
            {CAPABILITY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  activeCat === cat.id
                    ? 'bg-[#073321] text-white border-[#073321]'
                    : 'bg-white text-[#14231C] border-[#DCE6DF] hover:border-[#073321]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Five Service Categories */}
      {visibleCategories.map((category, idx) => {
        const Icon = category.icon;
        const isEven = idx % 2 === 1;
        return (
          <section
            key={category.id}
            id={category.id}
            className={`${
              isEven ? 'bg-white' : 'bg-[#F7FAF8]'
            } border-b border-[#DCE6DF]`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
              <RevealSection>
                {/* Category Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#DCE6DF]">
                  <div className="lg:col-span-7 space-y-3">
                    <div className="inline-flex items-center gap-2.5 text-[#073321]">
                      <Icon className="w-4 h-4" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                        {category.number}
                      </span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#14231C]">
                      {category.title}
                    </h2>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-sm sm:text-base text-[#14231C]/80 leading-relaxed">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                {/* Responsive Service Card Grid (Half-Curved Four Directions) */}
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.services.map((service, sIdx) => (
                    <div
                      key={service.title}
                      className="bg-white border border-[#DCE6DF] hover:border-[#073321] rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-sm group"
                    >
                      <div>
                        <span className="text-[11px] font-semibold tracking-[0.16em] text-[#789284]">
                          {String(sIdx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="text-lg font-semibold text-[#14231C] mt-3">
                          {service.title}
                        </h3>
                        <p className="text-sm text-[#14231C]/75 leading-relaxed mt-2.5">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#DCE6DF]/70">
                        <button
                          type="button"
                          onClick={() => onNavigate('/contact', service.title)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#073321] group-hover:text-[#14231C] cursor-pointer"
                        >
                          <span>Inquire about service</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </RevealSection>
            </div>
          </section>
        );
      })}

      {/* Enterprise Advisory Banner */}
      <section className="bg-[#073321] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EAF2ED]/70">
              CUSTOM ARCHITECTURE SCOPING
            </p>
            <h2 className="text-2xl sm:text-3xl font-light text-white">
              Need an integrated solution spanning multiple practices?
            </h2>
            <p className="text-sm sm:text-base text-[#EAF2ED]/80">
              Our engineering leads collaborate with your operational stakeholders to define technical scope, timeline milestones, and security governance.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2.5 rounded-xl bg-white text-[#073321] hover:bg-[#EAF2ED] text-sm font-semibold px-6 py-3.5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shrink-0"
          >
            <span>Schedule Technical Scoping</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// PAGE 04 — CASE STUDIES (/case-studies)
// ============================================================================

const CaseStudiesPage: React.FC<{
  onNavigate: (path: PageRoute, preselectedService?: string) => void;
}> = ({ onNavigate }) => {
  return (
    <div>
      {/* Header */}
      <section className="bg-white border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
              PORTFOLIO & CASE STUDIES
            </p>
            <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-[#14231C] leading-[1.12]">
              Real work. Documented with care.
            </h1>
            <p className="text-base sm:text-lg text-[#14231C]/80 leading-relaxed">
              Verified client platforms engineered and published by ExSofós System GEN. Each engagement is documented transparently with its verified implementation scope and publication status.
            </p>
          </div>
        </div>
      </section>

      {/* Alternating Left-Right Project Layouts */}
      {CASE_STUDIES.map((project, idx) => {
        const isReversed = idx % 2 === 1;
        return (
          <section
            key={project.id}
            className={`${
              isReversed ? 'bg-white' : 'bg-[#F7FAF8]'
            } border-b border-[#DCE6DF]`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
              <RevealSection>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Project Screenshot Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="bg-white border border-[#DCE6DF] rounded-2xl p-2.5 sm:p-3 shadow-xs overflow-hidden">
                      {/* Browser Frame Bar */}
                      <div className="flex items-center justify-between px-3 py-2 bg-[#F7FAF8] rounded-t-xl border-b border-[#DCE6DF]">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#DCE6DF]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#DCE6DF]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#DCE6DF]" />
                        </div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#789284]">
                          {project.category}
                        </span>
                      </div>

                      {/* Actual Supplied Project Screenshot */}
                      <div className="overflow-hidden rounded-b-xl bg-[#EAF2ED]/40 aspect-[16/10]">
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.015]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Project Documentation Column */}
                  <div
                    className={`lg:col-span-5 space-y-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#073321]">
                        {project.number}
                      </span>
                      <span className="text-[#DCE6DF]">|</span>
                      <span className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1 bg-[#EAF2ED] text-[#073321] text-[11px] font-semibold uppercase tracking-[0.12em]">
                        <CheckCircle2 className="w-3 h-3" />
                        {project.status}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-[#14231C] leading-snug">
                        {project.title}
                      </h2>
                      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#789284] mt-2">
                        Client: {project.client} · {project.category}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14231C]">
                        Project Context
                      </h3>
                      <p className="text-sm sm:text-base text-[#14231C]/80 leading-relaxed">
                        {project.context}
                      </p>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-[#DCE6DF]">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14231C]">
                        Verified Implementation Scope
                      </h3>
                      <ul className="space-y-2">
                        {project.scope.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#14231C]/85"
                          >
                            <Check className="w-4 h-4 text-[#073321] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('/contact', `Website Development (${project.category})`)
                        }
                        className="inline-flex items-center gap-2.5 rounded-xl bg-[#073321] hover:bg-[#0B442D] text-white text-sm font-medium px-5 py-3 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group"
                      >
                        <span>Discuss a similar project</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </div>
              </RevealSection>
            </div>
          </section>
        );
      })}
    </div>
  );
};

// ============================================================================
// PAGE 05 — CLIENT ENDORSEMENTS (/endorsements)
// ============================================================================

const ClientEndorsementsPage: React.FC<{
  onNavigate: (path: PageRoute) => void;
}> = ({ onNavigate }) => {
  const featuredVideo = ENDORSEMENT_VIDEOS[0];
  const archiveVideos = ENDORSEMENT_VIDEOS.slice(1);

  return (
    <div>
      {/* Header */}
      <section className="bg-white border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
              CLIENT ENDORSEMENTS & PERSPECTIVES
            </p>
            <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-[#14231C] leading-[1.12]">
              Verified perspectives from decision-makers.
            </h1>
            <p className="text-base sm:text-lg text-[#14231C]/80 leading-relaxed">
              Primary video interviews documenting real institutional collaboration with ExSofós System GEN. Every interview presented here is published with direct stakeholder consent.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Client Interview (Video 01) */}
      <section className="bg-[#F7FAF8] border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <RevealSection>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="inline-flex items-center gap-2 rounded-xl bg-[#073321] text-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Featured Client Interview</span>
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#789284]">
                {featuredVideo.label}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white border border-[#DCE6DF] rounded-2xl p-6 sm:p-8 shadow-2xs">
              <div className="lg:col-span-7">
                <YouTubeVideoPlayer video={featuredVideo} />
              </div>

              <div className="lg:col-span-5 space-y-5">
                <span className="inline-block rounded-xl px-3 py-1 bg-[#EAF2ED] text-[#073321] text-[11px] font-semibold uppercase tracking-[0.14em]">
                  Verified Client Perspective
                </span>
                <h2 className="text-2xl sm:text-3xl font-light text-[#14231C] leading-snug">
                  {featuredVideo.title}
                </h2>
                <p className="text-sm sm:text-base text-[#14231C]/80 leading-relaxed">
                  {featuredVideo.description}
                </p>
                <div className="pt-3 border-t border-[#DCE6DF] flex items-center justify-between">
                  <a
                    href={featuredVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#073321] hover:underline"
                  >
                    <span>Open on YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Interview Archive (Video 02 + Extensible Grid) */}
      <section className="bg-white border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <RevealSection>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
                  INTERVIEW ARCHIVE
                </p>
                <h2 className="text-2xl sm:text-3xl font-light text-[#14231C] mt-2">
                  Recorded Client Perspectives
                </h2>
              </div>
              <span className="text-xs text-[#789284]">
                Showing {ENDORSEMENT_VIDEOS.length} verified recordings
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {archiveVideos.map((video) => (
                <article
                  key={video.id}
                  className="border border-[#DCE6DF] rounded-2xl bg-[#F7FAF8] p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <YouTubeVideoPlayer video={video} />
                    <div className="mt-5 space-y-2.5">
                      <span className="inline-block rounded-xl px-3 py-1 bg-white border border-[#DCE6DF] text-[#073321] text-[10px] font-semibold uppercase tracking-[0.15em]">
                        {video.label}
                      </span>
                      <h3 className="text-xl font-medium text-[#14231C]">
                        {video.title}
                      </h3>
                      <p className="text-sm text-[#14231C]/80 leading-relaxed">
                        {video.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#DCE6DF] flex items-center justify-between">
                    <span className="text-xs font-medium text-[#789284]">
                      Verified Client Perspective
                    </span>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#073321] hover:underline"
                    >
                      <span>Watch on YouTube</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}

              {/* Governance Note Card for Additional Verified Recordings */}
              <div className="border border-dashed border-[#DCE6DF] rounded-2xl bg-white p-7 sm:p-8 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
                    ONGOING DOCUMENTATION
                  </span>
                  <h3 className="text-xl font-light text-[#14231C]">
                    Additional Client Interviews & Written Statements
                  </h3>
                  <p className="text-sm text-[#14231C]/75 leading-relaxed">
                    New client video sessions and written executive endorsements are added to this archive strictly after formal client review and publication approval.
                  </p>
                </div>
                <div className="pt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate('/case-studies')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#073321] hover:underline cursor-pointer"
                  >
                    <span>Inspect Deployed Case Studies</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Founder's Message Section */}
      <section className="bg-[#073321] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <RevealSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EAF2ED]/70">
                  FOUNDER’S MESSAGE
                </p>
                <h2 className="text-2xl sm:text-3xl font-light text-white">
                  Technology that creates lasting opportunities.
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-6 border-l border-white/20 pl-6 sm:pl-10">
                <blockquote className="text-lg sm:text-xl font-light text-[#EAF2ED] leading-relaxed">
                  “{BRAND.founder.message}”
                </blockquote>
                <div>
                  <p className="text-base font-semibold text-white">
                    {BRAND.founder.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#EAF2ED]/75 mt-1">
                    {BRAND.founder.role} · {BRAND.name}
                  </p>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Final Conversion CTA */}
      <section className="bg-[#EAF2ED] border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-light text-[#14231C]">
              Ready to build a dependable system for your organization?
            </h2>
            <p className="text-sm sm:text-base text-[#14231C]/80 mt-1.5">
              Speak directly with our leadership and engineering team.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2.5 rounded-xl bg-[#073321] hover:bg-[#0B442D] text-white text-sm font-medium px-6 py-3.5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shrink-0"
          >
            <span>Schedule Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// PAGE 06 — INSIGHTS (/insights)
// ============================================================================

const INSIGHT_CATEGORIES = [
  'All',
  'Enterprise Architecture',
  'Cybersecurity',
  'Digital Operations',
  'Applied AI',
  'Engineering',
  'Leadership'
] as const;

const InsightsPage: React.FC<{ onNavigate: (path: PageRoute) => void }> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);

  const activeArticle = useMemo(
    () => INSIGHTS_ARTICLES.find((a) => a.id === activeArticleId) || null,
    [activeArticleId]
  );

  const featuredArticle = INSIGHTS_ARTICLES[0];

  const filteredArticles = useMemo(() => {
    const pool =
      selectedCategory === 'All'
        ? INSIGHTS_ARTICLES.filter((a) => a.id !== featuredArticle.id)
        : INSIGHTS_ARTICLES.filter((a) => a.category === selectedCategory);
    return pool;
  }, [selectedCategory, featuredArticle.id]);

  // Individual Article Reader View
  if (activeArticle) {
    return (
      <div className="bg-white border-b border-[#DCE6DF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <button
            type="button"
            onClick={() => {
              setActiveArticleId(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#073321] hover:underline mb-8 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Insights Library</span>
          </button>

          <div className="space-y-4 pb-8 border-b border-[#DCE6DF]">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#789284]">
              <span className="text-[#073321]">{activeArticle.category}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {activeArticle.readTime}
              </span>
              <span>·</span>
              <span>{activeArticle.date}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-light tracking-tight text-[#14231C] leading-[1.15]">
              {activeArticle.title}
            </h1>

            <p className="text-base sm:text-lg text-[#14231C]/80 leading-relaxed pt-2">
              {activeArticle.summary}
            </p>
          </div>

          <div className="py-10 space-y-8">
            {activeArticle.sections.map((sec) => (
              <div key={sec.heading} className="space-y-3.5">
                <h2 className="text-xl sm:text-2xl font-medium text-[#14231C]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-base text-[#14231C]/85 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* Executive Briefing CTA inside Article */}
          <div className="mt-8 rounded-2xl bg-[#073321] text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EAF2ED]/70">
                EXECUTIVE BRIEFING
              </p>
              <h3 className="text-xl sm:text-2xl font-light text-white">
                Discuss how these architectural principles apply to your organization.
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 rounded-xl bg-white text-[#073321] hover:bg-[#EAF2ED] text-sm font-semibold px-5 py-3 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shrink-0"
            >
              <span>Request Briefing</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header & Category Filters */}
      <section className="bg-white border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
              INSIGHTS & EDITORIAL BRIEFINGS
            </p>
            <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-[#14231C] leading-[1.12]">
              Insight for decisions that shape what comes next.
            </h1>
            <p className="text-base sm:text-lg text-[#14231C]/80 leading-relaxed">
              Architectural perspectives, operational guidance, and engineering principles written by the ExSofós System GEN practice.
            </p>
          </div>

          {/* Category Filters */}
          <div className="mt-10 pt-6 border-t border-[#DCE6DF] flex flex-wrap gap-2">
            {INSIGHT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#073321] text-white border-[#073321]'
                    : 'bg-[#F7FAF8] text-[#14231C] border-[#DCE6DF] hover:border-[#073321]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article (Shown on 'All') */}
      {selectedCategory === 'All' && (
        <section className="bg-[#F7FAF8] border-b border-[#DCE6DF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <RevealSection>
              <div className="bg-white border border-[#DCE6DF] rounded-2xl p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xs">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em]">
                    <span className="rounded-lg bg-[#073321] text-white px-2.5 py-1">
                      Featured Essay
                    </span>
                    <span className="text-[#073321]">{featuredArticle.category}</span>
                    <span className="text-[#789284] inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredArticle.readTime}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-tight text-[#14231C] leading-snug">
                    {featuredArticle.title}
                  </h2>

                  <p className="text-base text-[#14231C]/80 leading-relaxed">
                    {featuredArticle.summary}
                  </p>
                </div>

                <div className="lg:col-span-4 lg:text-right">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveArticleId(featuredArticle.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2.5 rounded-xl bg-[#073321] hover:bg-[#0B442D] text-white text-sm font-medium px-6 py-3.5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group"
                  >
                    <span>Read Featured Briefing</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </RevealSection>
          </div>
        </section>
      )}

      {/* Article Cards Grid */}
      <section className="bg-white border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="border border-[#DCE6DF] rounded-2xl bg-[#F7FAF8] hover:border-[#073321] p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-sm group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#789284]">
                    <span className="text-[#073321]">{article.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-medium text-[#14231C] mt-4 leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-sm text-[#14231C]/75 leading-relaxed mt-3">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DCE6DF] flex items-center justify-between">
                  <span className="text-xs text-[#789284]">{article.date}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveArticleId(article.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#073321] cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Briefing CTA */}
      <section className="bg-[#EAF2ED] border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#073321]">
              EXECUTIVE BRIEFING DESK
            </p>
            <h2 className="text-2xl sm:text-3xl font-light text-[#14231C]">
              Request a tailored architecture or digital transformation briefing.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2.5 rounded-xl bg-[#073321] hover:bg-[#0B442D] text-white text-sm font-medium px-6 py-3.5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shrink-0"
          >
            <span>Schedule Briefing</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// PAGE 07 — CAREERS (/careers)
// ============================================================================

const CareersPage: React.FC = () => {
  const [selectedDisciplineFilter, setSelectedDisciplineFilter] = useState<string>('All');
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [applicationForm, setApplicationForm] = useState({
    fullName: '',
    email: '',
    telephone: '',
    discipline: 'Engineering',
    background: '',
    additionalInfo: '',
    honeypot: ''
  });
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const formSectionRef = useRef<HTMLDivElement | null>(null);

  const visibleDisciplines = useMemo(() => {
    if (selectedDisciplineFilter === 'All') return TALENT_DISCIPLINES;
    return TALENT_DISCIPLINES.filter((d) => d.id === selectedDisciplineFilter);
  }, [selectedDisciplineFilter]);

  const handleSelectDisciplineAndApply = (disciplineTitle: string) => {
    setApplicationForm((prev) => ({ ...prev, discipline: disciplineTitle }));
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setCvFile(null);
      return;
    }
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    if (!allowedTypes.includes(file.type) && !/\.(pdf|doc|docx)$/i.test(file.name)) {
      setFormErrors((prev) => ({
        ...prev,
        cvFile: 'Please upload a valid PDF, DOC, or DOCX document.'
      }));
      setCvFile(null);
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setFormErrors((prev) => ({
        ...prev,
        cvFile: 'File size must not exceed 10MB.'
      }));
      setCvFile(null);
      return;
    }
    setFormErrors((prev) => {
      const next = { ...prev };
      delete next.cvFile;
      return next;
    });
    setCvFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (applicationForm.honeypot) return;

    const errors: Record<string, string> = {};
    if (!applicationForm.fullName.trim()) {
      errors.fullName = 'Applicant full name is required.';
    }
    if (!applicationForm.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicationForm.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!applicationForm.telephone.trim()) {
      errors.telephone = 'Telephone number is required.';
    }
    if (!applicationForm.background.trim() || applicationForm.background.trim().length < 20) {
      errors.background = 'Please summarize your professional background (at least 20 characters).';
    }
    if (!cvFile) {
      errors.cvFile = 'Please attach your CV/resume (PDF, DOC, or DOCX).';
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    await new Promise((res) => setTimeout(res, 900));
    const refCode = `EXS-CAR-${Date.now().toString().slice(-6)}`;
    setSubmitting(false);
    setSubmittedRef(refCode);
  };

  return (
    <div>
      {/* Hero Banner with Collaborative Team Framing */}
      <section className="bg-[#073321] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EAF2ED]/75">
                CAREERS AT EXSOFÓS SYSTEM GEN
              </p>
              <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-white leading-[1.12]">
                Build technology that earns its place.
              </h1>
              <p className="text-base sm:text-lg text-[#EAF2ED]/85 leading-relaxed max-w-2xl">
                Join people who bring curiosity, discipline, and care to the systems organizations depend on.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-white/15 rounded-2xl bg-[#0B442D] p-7 space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EAF2ED]/75">
                  ENGINEERING CULTURE · WOLAITA SODO
                </p>
                <p className="text-sm text-[#EAF2ED]/90 leading-relaxed">
                  We value thorough documentation, architectural clarity, mutual accountability, and continuous learning across software, infrastructure, product experience, and delivery.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.14em] text-white/80">
                  <span className="px-3 py-1 rounded-xl border border-white/20">Disciplined Craft</span>
                  <span className="px-3 py-1 rounded-xl border border-white/20">Peer Review</span>
                  <span className="px-3 py-1 rounded-xl border border-white/20">Institutional Impact</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Vacancies Notice (Strict Integrity: No Fictional Vacancies) */}
      <section className="bg-[#EAF2ED]/60 border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white border border-[#DCE6DF] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#073321] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#073321]">
                  CURRENT HIRING STATUS
                </p>
                <p className="text-sm text-[#14231C]/85 mt-1">
                  Specific role requisitions are published here as new institutional programs open. Practitioners across our four talent disciplines are invited to register their interest and submit their CV for upcoming cohort reviews.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => formSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="px-4 py-2.5 rounded-xl bg-[#073321] text-white text-xs font-semibold uppercase tracking-[0.14em] shrink-0 cursor-pointer hover:bg-[#0B442D] transition-all duration-200 hover:-translate-y-0.5"
            >
              Register Interest
            </button>
          </div>
        </div>
      </section>

      {/* Talent Discipline Filters & Cards */}
      <section className="bg-white border-b border-[#DCE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#DCE6DF]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
                TALENT DISCIPLINES
              </p>
              <h2 className="text-3xl font-light text-[#14231C] mt-2">
                Explore Our Practice Areas
              </h2>
            </div>

            {/* Discipline Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {['All', ...TALENT_DISCIPLINES.map((d) => d.id)].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedDisciplineFilter(filter)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    selectedDisciplineFilter === filter
                      ? 'bg-[#073321] text-white border-[#073321]'
                      : 'bg-[#F7FAF8] text-[#14231C] border-[#DCE6DF] hover:border-[#073321]'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Individual Discipline Cards (Half-Curved Four Directions) */}
          <div className="mt-10 space-y-5">
            {visibleDisciplines.map((disc) => {
              const isExpanded = expandedCardId === disc.id;
              return (
                <div
                  key={disc.id}
                  className="border border-[#DCE6DF] rounded-2xl bg-white hover:border-[#073321] transition-all duration-300 shadow-2xs overflow-hidden"
                >
                  {/* Main Horizontal Card Row */}
                  <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    {/* Left Logo Avatar + Role Info */}
                    <div className="flex flex-col sm:flex-row sm:items-start gap-5 flex-1">
                      {/* Circular ExSofós Logo Badge */}
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-[#DCE6DF] bg-[#F7FAF8] flex items-center justify-center p-2.5 shrink-0">
                        <img
                          src={BRAND.careerCardLogoUrl}
                          alt="ExSofós System GEN"
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div className="space-y-2.5 flex-1">
                        <h3 className="text-xl sm:text-2xl font-semibold text-[#14231C] tracking-tight">
                          {disc.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#14231C]/75 leading-relaxed max-w-2xl">
                          {disc.summary}
                        </p>

                        {/* Meta Row: Location (Addis Ababa, Remote, Hybrid) & Posted Date */}
                        <div className="pt-2 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs sm:text-sm text-[#14231C]/80">
                          <span className="inline-flex items-center gap-2 font-medium text-[#14231C]">
                            <MapPin className="w-4 h-4 text-[#073321] shrink-0" />
                            <span>{disc.location}</span>
                          </span>
                          <span className="inline-flex items-center gap-2 text-[#789284]">
                            <Pin className="w-4 h-4 text-[#073321] shrink-0" />
                            <span>
                              <strong className="font-medium text-[#14231C]">Posted</strong> |{' '}
                              {disc.postedDate}
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right Action Pill Button (Reference-Inspired Dual-Node CTA) */}
                    <div className="flex items-center gap-3 shrink-0 self-start lg:self-center">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCardId((prev) => (prev === disc.id ? null : disc.id))
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex items-center group cursor-pointer focus:outline-none"
                      >
                        <span className="bg-[#073321] group-hover:bg-[#0B442D] text-white text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition-colors">
                          {isExpanded ? 'Hide details' : 'View details'}
                        </span>
                        <span className="-ml-2 w-10 h-10 rounded-full bg-[#073321] group-hover:bg-[#0B442D] border-2 border-white text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                          <ArrowUpRight
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-90' : ''
                            }`}
                          />
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Expandable Key Responsibilities & Requirements Drawer */}
                  {isExpanded && (
                    <div className="px-6 sm:px-8 pb-8 pt-6 border-t border-[#DCE6DF] bg-[#F7FAF8]">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Key Responsibilities */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#073321]">
                            Key Responsibilities
                          </h4>
                          <ul className="space-y-2.5">
                            {disc.keyResponsibilities.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-[#14231C]/85 leading-relaxed"
                              >
                                <CheckCircle2 className="w-4 h-4 text-[#073321] shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Requirements */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#073321]">
                            Requirements
                          </h4>
                          <ul className="space-y-2.5">
                            {disc.requirements.map((req) => (
                              <li
                                key={req}
                                className="flex items-start gap-2.5 text-sm text-[#14231C]/85 leading-relaxed"
                              >
                                <Check className="w-4 h-4 text-[#073321] shrink-0 mt-0.5" />
                                <span>{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Focus Tags & Direct Register Interest CTA */}
                      <div className="mt-6 pt-5 border-t border-[#DCE6DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                          {disc.focusAreas.map((area) => (
                            <span
                              key={area}
                              className="px-3 py-1 rounded-xl bg-white border border-[#DCE6DF] text-xs text-[#14231C]/80"
                            >
                              {area}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSelectDisciplineAndApply(disc.title)}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#073321] hover:bg-[#0B442D] text-white text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shrink-0 group"
                        >
                          <span>Register Interest in {disc.title}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Talent Registration & CV Upload Form */}
      <section ref={formSectionRef} className="bg-[#F7FAF8] border-b border-[#DCE6DF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="bg-white border border-[#DCE6DF] rounded-2xl p-7 sm:p-10 lg:p-12 shadow-2xs">
            <div className="space-y-2 pb-7 border-b border-[#DCE6DF]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
                TALENT REGISTRY & APPLICATION SUBMISSION
              </p>
              <h2 className="text-2xl sm:text-3xl font-light text-[#14231C]">
                Register Interest / Submit Candidate Dossier
              </h2>
              <p className="text-sm text-[#14231C]/75">
                All candidate submissions and CV documents are transmitted securely for review by the ExSofós System GEN leadership and engineering desk.
              </p>
            </div>

            {submittedRef ? (
              <div className="py-10 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-xl bg-[#EAF2ED] text-[#073321] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Application Recorded · Ref {submittedRef}</span>
                </div>
                <h3 className="text-2xl font-light text-[#14231C]">
                  Thank you, {applicationForm.fullName}.
                </h3>
                <p className="text-sm sm:text-base text-[#14231C]/80 leading-relaxed">
                  Your candidate profile for <strong>{applicationForm.discipline}</strong> along with your attached CV (<strong>{cvFile?.name}</strong>) has been prepared and logged under reference <strong>{submittedRef}</strong>.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setCvFile(null);
                      setApplicationForm({
                        fullName: '',
                        email: '',
                        telephone: '',
                        discipline: 'Engineering',
                        background: '',
                        additionalInfo: '',
                        honeypot: ''
                      });
                    }}
                    className="px-5 py-2.5 rounded-xl border border-[#DCE6DF] hover:border-[#073321] text-xs font-semibold uppercase tracking-[0.14em] text-[#073321] cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                {/* Honeypot anti-spam */}
                <input
                  type="text"
                  name="company_website"
                  value={applicationForm.honeypot}
                  onChange={(e) =>
                    setApplicationForm({ ...applicationForm, honeypot: e.target.value })
                  }
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14231C] mb-2">
                      Applicant Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={applicationForm.fullName}
                      onChange={(e) =>
                        setApplicationForm({ ...applicationForm, fullName: e.target.value })
                      }
                      placeholder="e.g., Dawit Bekele"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAF8] border border-[#DCE6DF] focus:border-[#073321] focus:bg-white focus:outline-none text-sm text-[#14231C]"
                    />
                    {formErrors.fullName && (
                      <p className="text-xs text-red-700 mt-1.5">{formErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14231C] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={applicationForm.email}
                      onChange={(e) =>
                        setApplicationForm({ ...applicationForm, email: e.target.value })
                      }
                      placeholder="name@domain.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAF8] border border-[#DCE6DF] focus:border-[#073321] focus:bg-white focus:outline-none text-sm text-[#14231C]"
                    />
                    {formErrors.email && (
                      <p className="text-xs text-red-700 mt-1.5">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14231C] mb-2">
                      Telephone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={applicationForm.telephone}
                      onChange={(e) =>
                        setApplicationForm({ ...applicationForm, telephone: e.target.value })
                      }
                      placeholder="+251 9XX XXX XXX"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAF8] border border-[#DCE6DF] focus:border-[#073321] focus:bg-white focus:outline-none text-sm text-[#14231C]"
                    />
                    {formErrors.telephone && (
                      <p className="text-xs text-red-700 mt-1.5">{formErrors.telephone}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14231C] mb-2">
                      Selected Discipline *
                    </label>
                    <select
                      value={applicationForm.discipline}
                      onChange={(e) =>
                        setApplicationForm({ ...applicationForm, discipline: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAF8] border border-[#DCE6DF] focus:border-[#073321] focus:bg-white focus:outline-none text-sm text-[#14231C]"
                    >
                      {TALENT_DISCIPLINES.map((d) => (
                        <option key={d.id} value={d.title}>
                          {d.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14231C] mb-2">
                    Professional Background & Technical Stack *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={applicationForm.background}
                    onChange={(e) =>
                      setApplicationForm({ ...applicationForm, background: e.target.value })
                    }
                    placeholder="Summarize your core engineering, infrastructure, design, or delivery experience..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F7FAF8] border border-[#DCE6DF] focus:border-[#073321] focus:bg-white focus:outline-none text-sm text-[#14231C]"
                  />
                  {formErrors.background && (
                    <p className="text-xs text-red-700 mt-1.5">{formErrors.background}</p>
                  )}
                </div>

                {/* CV / Resume Upload */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14231C] mb-2">
                    CV / Resume Upload (PDF, DOC, DOCX · Max 10MB) *
                  </label>
                  <label className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-4 py-4 rounded-xl bg-[#F7FAF8] border border-dashed border-[#789284] hover:border-[#073321] cursor-pointer transition-colors">
                    <div className="flex items-center gap-3">
                      <Upload className="w-5 h-5 text-[#073321] shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-[#14231C]">
                          {cvFile ? cvFile.name : 'Select your CV or Resume file'}
                        </p>
                        <p className="text-xs text-[#789284]">
                          {cvFile
                            ? `${(cvFile.size / 1024).toFixed(0)} KB · Ready for secure upload`
                            : 'Accepted formats: .pdf, .doc, .docx'}
                        </p>
                      </div>
                    </div>
                    <span className="px-3 py-1.5 rounded-xl bg-white border border-[#DCE6DF] text-xs font-semibold uppercase tracking-[0.14em] text-[#073321]">
                      Browse File
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                  {formErrors.cvFile && (
                    <p className="text-xs text-red-700 mt-1.5">{formErrors.cvFile}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14231C] mb-2">
                    Additional Information / Portfolio Links (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={applicationForm.additionalInfo}
                    onChange={(e) =>
                      setApplicationForm({
                        ...applicationForm,
                        additionalInfo: e.target.value
                      })
                    }
                    placeholder="GitHub profile, published systems, or availability notes..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F7FAF8] border border-[#DCE6DF] focus:border-[#073321] focus:bg-white focus:outline-none text-sm text-[#14231C]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-[#789284]">
                    <Lock className="w-3.5 h-3.5 text-[#073321]" />
                    <span>Protected storage policy · Reviewed confidentially</span>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#073321] hover:bg-[#0B442D] disabled:opacity-60 text-white text-sm font-medium px-7 py-3.5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>{submitting ? 'Submitting Application...' : 'Submit Application'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// PAGE 08 — CONTACT (/contact)
// ============================================================================

const ContactPage: React.FC<{ initialService?: string }> = ({ initialService }) => {
  const serviceOptions = useMemo(() => {
    const list: string[] = [
      'Custom Software Solutions',
      'Web Application Development',
      'Android Application Development',
      'Enterprise Systems & ERP',
      'API Development & Integration',
      'Website & E-Commerce Platform',
      'Booking & Ordering System',
      'IT Infrastructure & Hardware-Enabled Services',
      'Cybersecurity Solutions',
      'Digital Marketing & Branding',
      'AI-Powered Solutions & Intelligent Automation',
      'General Enterprise Consultation'
    ];
    if (initialService && !list.includes(initialService)) {
      return [initialService, ...list];
    }
    return list;
  }, [initialService]);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    serviceRequired: initialService || serviceOptions[0],
    projectContext: '',
    honeypot: ''
  });

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, serviceRequired: initialService }));
    }
  }, [initialService]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');
  const [inquiryId, setInquiryId] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return;

    const nextErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid corporate or personal email address.';
    }
    if (!formData.projectContext.trim() || formData.projectContext.trim().length < 15) {
      nextErrors.projectContext = 'Please share a brief overview of your project or operational requirements.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('submitting');
    await new Promise((res) => setTimeout(res, 850));
    setInquiryId(`EXS-INQ-${Date.now().toString().slice(-6)}`);
    setStatus('sent');
  };

  return (
    <section className="bg-[#073321] text-white min-h-[calc(100vh-140px)] flex items-center border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Left Column: Deep-Green Editorial Contact Specification */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EAF2ED]/75">
                BEGIN THE CONVERSATION.
              </p>
              <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-white leading-[1.12]">
                Your next advantage starts with a better question.
              </h1>
              <p className="text-base text-[#EAF2ED]/80 leading-relaxed">
                Reach our enterprise engineering and advisory desk directly. Whether scoping a new ERP deployment, custom software platform, or infrastructure modernization, we respond with clarity and technical rigor.
              </p>
            </div>

            {/* Verified Contact Details */}
            <div className="space-y-5 pt-6 border-t border-white/15">
              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#789284] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#EAF2ED]/60">
                    DIRECT ENTERPRISE EMAIL
                  </span>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-base text-white hover:underline mt-0.5 inline-block break-all"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#789284] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#EAF2ED]/60">
                    TELEPHONE & PRIMARY WHATSAPP
                  </span>
                  <div className="space-y-1 mt-0.5 text-base text-white">
                    <a href="tel:+251958753308" className="block hover:underline">
                      +251958753308 <span className="text-xs text-[#EAF2ED]/65">(Primary / WhatsApp)</span>
                    </a>
                    <a href="tel:+251928808281" className="block hover:underline">
                      +251928808281
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#789284] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#EAF2ED]/60">
                    HEADQUARTERS
                  </span>
                  <p className="text-base text-white mt-0.5">{BRAND.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: White Enterprise Inquiry Form (Half-Curved Four Directions) */}
          <div className="lg:col-span-7">
            <div className="bg-white text-[#14231C] rounded-2xl p-7 sm:p-10 lg:p-12 border border-[#DCE6DF] shadow-md">
              <div className="pb-6 border-b border-[#DCE6DF]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
                  ENTERPRISE INQUIRY DESK
                </p>
                <h2 className="text-2xl sm:text-3xl font-light text-[#14231C] mt-2">
                  Tell us a little about it.
                </h2>
              </div>

              {status === 'sent' ? (
                <div className="py-8 space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-xl bg-[#EAF2ED] text-[#073321] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Inquiry Structured · Ref {inquiryId}</span>
                  </div>

                  <h3 className="text-2xl font-light text-[#14231C]">
                    Your consultation request is ready for {BRAND.email}.
                  </h3>

                  <p className="text-sm sm:text-base text-[#14231C]/80 leading-relaxed">
                    Thank you, <strong>{formData.fullName}</strong>. We have validated your inquiry regarding <strong>{formData.serviceRequired}</strong>. You may also dispatch this structured briefing immediately via your mail client or direct desk channel below.
                  </p>

                  <div className="rounded-xl bg-[#F7FAF8] border border-[#DCE6DF] p-4 text-xs text-[#14231C]/80 space-y-1">
                    <p>
                      <strong>Recipient Desk:</strong> {BRAND.email}
                    </p>
                    <p>
                      <strong>Reference ID:</strong> {inquiryId}
                    </p>
                    <p>
                      <strong>Practice Area:</strong> {formData.serviceRequired}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={`mailto:${BRAND.email}?subject=${encodeURIComponent(
                        `[${inquiryId}] Enterprise Inquiry — ${formData.serviceRequired}`
                      )}&body=${encodeURIComponent(
                        `Full Name: ${formData.fullName}\nEmail: ${formData.email}\nService Required: ${formData.serviceRequired}\n\nProject Context:\n${formData.projectContext}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#073321] hover:bg-[#0B442D] text-white text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Dispatch via Email Client</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setFormData({
                          fullName: '',
                          email: '',
                          serviceRequired: serviceOptions[0],
                          projectContext: '',
                          honeypot: ''
                        });
                      }}
                      className="px-5 py-3 rounded-xl border border-[#DCE6DF] hover:border-[#073321] text-xs font-semibold uppercase tracking-[0.14em] text-[#14231C] cursor-pointer"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
                  {/* Anti-spam honeypot */}
                  <input
                    type="text"
                    name="fax_number"
                    value={formData.honeypot}
                    onChange={(e) =>
                      setFormData({ ...formData, honeypot: e.target.value })
                    }
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-full-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14231C] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-full-name"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl bg-[#F7FAF8] border border-[#DCE6DF] focus:border-[#073321] focus:bg-white focus:outline-none text-sm text-[#14231C]"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-700 mt-1.5">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14231C] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="name@organization.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#F7FAF8] border border-[#DCE6DF] focus:border-[#073321] focus:bg-white focus:outline-none text-sm text-[#14231C]"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-700 mt-1.5">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14231C] mb-2"
                    >
                      Service Required *
                    </label>
                    <select
                      id="contact-service"
                      value={formData.serviceRequired}
                      onChange={(e) =>
                        setFormData({ ...formData, serviceRequired: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAF8] border border-[#DCE6DF] focus:border-[#073321] focus:bg-white focus:outline-none text-sm text-[#14231C]"
                    >
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-context"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14231C] mb-2"
                    >
                      Additional Project Context *
                    </label>
                    <textarea
                      id="contact-context"
                      rows={4}
                      required
                      value={formData.projectContext}
                      onChange={(e) =>
                        setFormData({ ...formData, projectContext: e.target.value })
                      }
                      placeholder="Describe your operational objectives, target timeline, or existing system environment..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAF8] border border-[#DCE6DF] focus:border-[#073321] focus:bg-white focus:outline-none text-sm text-[#14231C]"
                    />
                    {errors.projectContext && (
                      <p className="text-xs text-red-700 mt-1.5">{errors.projectContext}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-xs text-[#789284]">
                      Direct routing to {BRAND.email}
                    </span>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#073321] hover:bg-[#0B442D] disabled:opacity-60 text-white text-sm font-medium px-7 py-3.5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group"
                    >
                      <span>
                        {status === 'submitting' ? 'Validating Inquiry...' : 'Submit Inquiry'}
                      </span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// GOVERNANCE & POLICY MODAL (FOOTER LINKS)
// ============================================================================

const PolicyModal: React.FC<{
  policy: 'security' | 'governance' | 'privacy' | null;
  onClose: () => void;
}> = ({ policy, onClose }) => {
  if (!policy) return null;

  const content = {
    security: {
      eyebrow: 'ENTERPRISE SECURITY POLICY',
      title: 'Information & Application Security Governance',
      body: [
        'ExSofós System GEN enforces defense-in-depth engineering controls across all custom software, ERP systems, APIs, and infrastructure deployments.',
        'All client environments are built with encrypted transport (TLS), role-based access control, principle-of-least-privilege service credentials, and structured audit logging.'
      ]
    },
    governance: {
      eyebrow: 'SERVICE GOVERNANCE',
      title: 'Delivery Discipline & Lifecycle Stewardship',
      body: [
        'Every ExSofós System GEN engagement follows documented milestone verification, architectural review, and transparent scope accountability.',
        'Post-deployment technical support and maintenance are governed by explicit response protocols and structured system handover documentation.'
      ]
    },
    privacy: {
      eyebrow: 'PRIVACY & DATA PROTECTION',
      title: 'Institutional Confidentiality & Data Stewardship',
      body: [
        'Inquiries, project specifications, and candidate CVs submitted through ExSofós System GEN channels are used strictly for enterprise consultation and recruitment evaluation.',
        'We never sell, rent, or distribute client or applicant records to unauthorized third parties.'
      ]
    }
  }[policy];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-[#14231C]/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#DCE6DF] rounded-2xl max-w-lg w-full p-7 sm:p-8 space-y-5 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#DCE6DF] pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#789284]">
              {content.eyebrow}
            </p>
            <h3 className="text-xl font-medium text-[#14231C] mt-1">
              {content.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-xl text-[#14231C]/70 hover:text-[#14231C] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-3 text-sm text-[#14231C]/80 leading-relaxed">
          {content.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#073321] text-white text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION SHELL & ROUTE CONTROLLER
// ============================================================================

export function App() {
  const [currentPath, setCurrentPath] = useState<PageRoute>('/');
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [activePolicy, setActivePolicy] = useState<'security' | 'governance' | 'privacy' | null>(
    null
  );

  // Sync document title for SEO & clarity
  useEffect(() => {
    const titles: Record<PageRoute, string> = {
      '/': 'ExSofós System GEN — Extreme Wisdom in Enterprise Technology',
      '/about': 'About Us — ExSofós System GEN',
      '/services': 'Capabilities & Enterprise Services — ExSofós System GEN',
      '/case-studies': 'Case Studies & Portfolio — ExSofós System GEN',
      '/endorsements': 'Client Endorsements & Perspectives — ExSofós System GEN',
      '/insights': 'Insights & Executive Briefings — ExSofós System GEN',
      '/careers': 'Careers & Talent Registry — ExSofós System GEN',
      '/contact': 'Contact Enterprise Desk — ExSofós System GEN'
    };
    document.title = titles[currentPath];
  }, [currentPath]);

  const navigate = (path: PageRoute, serviceContext?: string) => {
    if (serviceContext) {
      setPreselectedService(serviceContext);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-white text-[#14231C] antialiased selection:bg-[#073321] selection:text-white overflow-x-hidden"
      style={{
        fontFamily:
          "'Manrope', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
    >
      {/* Top Tech Scroll Progress Bar */}
      <TopScrollProgress />

      {/* Subtle Desktop Radial Sage Cursor Glow */}
      <DesktopAmbientCursorGlow />

      {/* Global Announcement Bar & Sticky Header */}
      <GlobalHeader currentPath={currentPath} onNavigate={navigate} />

      {/* Multi-Page Route Viewport */}
      <main className="flex-1">
        {currentPath === '/' && <OverviewPage onNavigate={navigate} />}
        {currentPath === '/about' && <AboutPage onNavigate={navigate} />}
        {currentPath === '/services' && <CapabilitiesPage onNavigate={navigate} />}
        {currentPath === '/case-studies' && <CaseStudiesPage onNavigate={navigate} />}
        {currentPath === '/endorsements' && <ClientEndorsementsPage onNavigate={navigate} />}
        {currentPath === '/insights' && <InsightsPage onNavigate={navigate} />}
        {currentPath === '/careers' && <CareersPage />}
        {currentPath === '/contact' && <ContactPage initialService={preselectedService} />}
      </main>

      {/* Deep-Green Multi-Column Global Footer */}
      <GlobalFooter
        onNavigate={navigate}
        onOpenPolicyModal={(policy) => setActivePolicy(policy)}
      />

      {/* Governance & Security Policy Modal */}
      <PolicyModal policy={activePolicy} onClose={() => setActivePolicy(null)} />
    </div>
  );
}

export default App;