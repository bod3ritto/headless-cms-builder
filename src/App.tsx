
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RotateCw,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Globe,
  Monitor,
  Tablet,
  Smartphone,
  Copy,
  Check,
  Plus,
  Trash2,
  MoveUp,
  MoveDown,
  Eye,
  EyeOff,
  Code,
  Sparkles,
  Layers,
  Palette,
  FileText,
  ShieldCheck,
  RefreshCw,
  Cpu,
  HardDrive,
  Gauge,
  ShoppingBag,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════
   1. INTERAKTYWNY KONFIGURATOR PRODUKTU 3D/CSS
   (Concept 1 - Slug: `konfigurator-produktowy`)
   ═══════════════════════════════════════════════════════════ */

interface ColorOption {
  id: string;
  name: string;
  hex: string;
  glow: string;
  price: number;
}

const COLORS: ColorOption[] = [
  { id: "violet", name: "Cyber Violet", hex: "#8b5cf6", glow: "rgba(139, 92, 246, 0.5)", price: 0 },
  { id: "cyan", name: "Electric Cyan", hex: "#06b6d4", glow: "rgba(6, 182, 212, 0.5)", price: 150 },
  { id: "amber", name: "Sunset Gold", hex: "#f59e0b", glow: "rgba(245, 158, 11, 0.5)", price: 200 },
  { id: "rose", name: "Neon Pink", hex: "#f43f5e", glow: "rgba(244, 63, 94, 0.5)", price: 250 },
  { id: "dark", name: "Obsidian Black", hex: "#18181b", glow: "rgba(255, 255, 255, 0.2)", price: 0 },
];

export function ProductConfiguratorPrototype() {
  const [selectedColor, setSelectedColor] = useState<ColorOption>(COLORS[0]);
  const [rotation, setRotation] = useState(0);
  const [isAutoRotate, setIsAutoRotate] = useState(false);
  const [cpu, setCpu] = useState<"base" | "rtx" | "quantum">("base");
  const [ram, setRam] = useState<"32gb" | "64gb" | "128gb">("32gb");
  const [storage, setStorage] = useState<"1tb" | "2tb" | "4tb">("1tb");
  const [rgbMode, setRgbMode] = useState<"off" | "reactive" | "dual">("reactive");
  const [material, setMaterial] = useState<"aluminium" | "carbon" | "titanium">("aluminium");
  const [copied, setCopied] = useState(false);
  const [orderStatus, setOrderStatus] = useState<string | null>(null);

  // Auto rotation effect
  useEffect(() => {
    if (!isAutoRotate) return;
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 2) % 360);
    }, 40);
    return () => clearInterval(interval);
  }, [isAutoRotate]);

  // Base price calculator
  const basePrice = 8999;
  const cpuPrice = cpu === "base" ? 0 : cpu === "rtx" ? 3200 : 6500;
  const ramPrice = ram === "32gb" ? 0 : ram === "64gb" ? 1200 : 2800;
  const storagePrice = storage === "1tb" ? 0 : storage === "2tb" ? 900 : 2100;
  const rgbPrice = rgbMode === "off" ? 0 : rgbMode === "reactive" ? 350 : 650;
  const materialPrice = material === "aluminium" ? 0 : material === "carbon" ? 800 : 1500;
  const totalPrice = basePrice + selectedColor.price + cpuPrice + ramPrice + storagePrice + rgbPrice + materialPrice;

  const handleCopyConfig = () => {
    const configData = {
      model: "CyberStation Pro X (2026)",
      color: selectedColor.name,
      cpu: cpu === "base" ? "M4 Max 16-Core" : cpu === "rtx" ? "RTX 5090 AI Workstation" : "Quantum Core v2",
      ram,
      storage,
      rgbMode,
      material,
      totalPrice: `${totalPrice.toLocaleString("pl-PL")} zł`,
    };
    navigator.clipboard.writeText(JSON.stringify(configData, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleOrder = () => {
    setOrderStatus("Zamówienie demonstracyjne złożone pomyślnie!");
    setTimeout(() => setOrderStatus(null), 3500);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[640px] bg-[#0a0a0f] text-text-primary rounded-xl overflow-hidden border border-white/10">
      {/* 3D Visualizer Camera Viewport */}
      <div className="relative flex-1 flex flex-col justify-between p-6 bg-gradient-to-b from-[#0d0e17] via-[#090a12] to-[#05050a] border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
        {/* Header HUD info */}
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs backdrop-blur-md">
            <Sparkles size={14} className="text-accent" />
            <span className="font-semibold tracking-wide">CyberStation Pro X</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsAutoRotate(!isAutoRotate)}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border transition-all ${
                isAutoRotate
                  ? "border-accent bg-accent/20 text-accent"
                  : "border-white/10 bg-white/5 text-text-secondary hover:text-white"
              }`}
            >
              <RotateCw size={13} className={isAutoRotate ? "animate-spin" : ""} />
              Auto-Obrót
            </button>
          </div>
        </div>

        {/* 3D CSS Canvas Simulation */}
        <div className="my-12 flex items-center justify-center relative min-h-[280px]">
          {/* Ambient lighting backdrop */}
          <div
            className="absolute h-64 w-64 rounded-full blur-[90px] transition-all duration-700 pointer-events-none opacity-40"
            style={{ backgroundColor: selectedColor.hex }}
          />

          {/* Interactive 3D Model Box Container */}
          <motion.div
            animate={{ rotateY: rotation }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            style={{ perspective: 1000 }}
            className="relative h-56 w-72 cursor-grab active:cursor-grabbing"
          >
            {/* Chassis Main Shell */}
            <div
              className="relative h-full w-full rounded-2xl border border-white/20 p-5 shadow-2xl backdrop-blur-xl transition-colors duration-500 flex flex-col justify-between"
              style={{
                backgroundColor: material === "carbon" ? "#0f1117" : material === "titanium" ? "#1a1d24" : "#12141d",
                boxShadow: `0 20px 50px -10px ${selectedColor.glow}`,
              }}
            >
              {/* Dynamic RGB Top Bar */}
              <div className="flex items-center justify-between">
                <div
                  className="h-2 w-28 rounded-full transition-colors duration-500"
                  style={{
                    backgroundColor: selectedColor.hex,
                    boxShadow: rgbMode !== "off" ? `0 0 14px ${selectedColor.hex}` : "none",
                  }}
                />
                <div className="flex gap-1">
                  <div className="h-2 w-2 rounded-full bg-rose-500/80" />
                  <div className="h-2 w-2 rounded-full bg-emerald-500/80" />
                </div>
              </div>

              {/* Middle Component Grill View */}
              <div className="my-4 grid grid-cols-3 gap-2">
                <div className="rounded-lg bg-black/40 border border-white/10 p-2.5 flex flex-col items-center justify-center">
                  <Cpu size={18} className="text-accent mb-1" />
                  <span className="text-[10px] text-text-muted font-mono">{cpu.toUpperCase()}</span>
                </div>
                <div className="rounded-lg bg-black/40 border border-white/10 p-2.5 flex flex-col items-center justify-center">
                  <Gauge size={18} className="text-emerald-400 mb-1" />
                  <span className="text-[10px] text-text-muted font-mono">{ram.toUpperCase()}</span>
                </div>
                <div className="rounded-lg bg-black/40 border border-white/10 p-2.5 flex flex-col items-center justify-center">
                  <HardDrive size={18} className="text-cyan-400 mb-1" />
                  <span className="text-[10px] text-text-muted font-mono">{storage.toUpperCase()}</span>
                </div>
              </div>

              {/* Bottom Power & RGB strip */}
              <div className="flex items-center justify-between border-t border-white/10 pt-2">
                <span className="text-[10px] text-text-muted tracking-wider">STAN: 60 FPS LIVE</span>
                <div
                  className="h-3 w-3 rounded-full transition-all"
                  style={{
                    backgroundColor: selectedColor.hex,
                    boxShadow: `0 0 8px ${selectedColor.hex}`,
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Viewport Camera Presets */}
        <div className="flex items-center justify-center gap-2 z-10">
          {[
            { label: "Przód 0°", deg: 0 },
            { label: "Bok 90°", deg: 90 },
            { label: "Tył 180°", deg: 180 },
            { label: "Bok 270°", deg: 270 },
          ].map((preset) => (
            <button
              key={preset.label}
              onClick={() => {
                setIsAutoRotate(false);
                setRotation(preset.deg);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition-all ${
                rotation === preset.deg && !isAutoRotate
                  ? "border-accent bg-accent/20 text-accent"
                  : "border-white/10 bg-white/5 text-text-secondary hover:text-white"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Customizer Control Panel Sidebar */}
      <div className="w-full lg:w-96 p-6 bg-[#0c0d15] flex flex-col justify-between gap-6 overflow-y-auto">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <Sliders size={20} className="text-accent" />
            Konfiguracja Sprzętu
          </h3>
          <p className="text-xs text-text-muted mt-1">Dostosuj podzespoły i warianty kolorystyczne</p>

          {/* Color Switcher */}
          <div className="mt-5">
            <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary">Wykończenie Kolorystyczne</label>
            <div className="mt-2.5 flex items-center gap-2.5">
              {COLORS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedColor(c)}
                  style={{ backgroundColor: c.hex }}
                  className={`h-7 w-7 rounded-full transition-transform cursor-pointer ${
                    selectedColor.id === c.id
                      ? "ring-2 ring-white ring-offset-2 ring-offset-black scale-110"
                      : "opacity-70 hover:opacity-100"
                  }`}
                  title={`${c.name} (+${c.price}zł)`}
                />
              ))}
            </div>
            <div className="mt-1.5 text-xs text-text-muted flex justify-between">
              <span>{selectedColor.name}</span>
              <span>{selectedColor.price > 0 ? `+${selectedColor.price} zł` : "W cenie"}</span>
            </div>
          </div>

          {/* Processor Options */}
          <div className="mt-5">
            <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary">Procesor i GPU</label>
            <div className="mt-2 space-y-1.5">
              {[
                { id: "base", name: "M4 Max 16-Core", desc: "Zintegrowane AI Neural Engine", addPrice: 0 },
                { id: "rtx", name: "RTX 5090 AI Workstation", desc: "24GB VRAM GDDR7", addPrice: 3200 },
                { id: "quantum", name: "Quantum Core Dual Neural", desc: "Dedykowany akcelerator ML", addPrice: 6500 },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setCpu(opt.id as any)}
                  className={`w-full flex items-center justify-between rounded-xl border p-3 text-left text-xs transition-all ${
                    cpu === opt.id
                      ? "border-accent bg-accent/15 text-white"
                      : "border-white/10 bg-white/5 text-text-secondary hover:border-white/20"
                  }`}
                >
                  <div>
                    <div className="font-semibold text-white">{opt.name}</div>
                    <div className="text-[10px] text-text-muted">{opt.desc}</div>
                  </div>
                  <span className="font-mono text-accent">{opt.addPrice > 0 ? `+${opt.addPrice} zł` : "Standard"}</span>
                </button>
              ))}
            </div>
          </div>

          {/* RAM & Storage Grid */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary">Pamięć RAM</label>
              <div className="mt-2 space-y-1">
                {[
                  { id: "32gb", label: "32GB RAM", price: 0 },
                  { id: "64gb", label: "64GB RAM", price: 1200 },
                  { id: "128gb", label: "128GB RAM", price: 2800 },
                ].map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRam(r.id as any)}
                    className={`w-full rounded-lg border py-1.5 px-2 text-center text-xs font-medium transition-all ${
                      ram === r.id
                        ? "border-accent bg-accent/20 text-accent"
                        : "border-white/10 bg-white/5 text-text-muted hover:text-white"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary">Dysk SSD</label>
              <div className="mt-2 space-y-1">
                {[
                  { id: "1tb", label: "1TB SSD", price: 0 },
                  { id: "2tb", label: "2TB SSD", price: 900 },
                  { id: "4tb", label: "4TB SSD", price: 2100 },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStorage(s.id as any)}
                    className={`w-full rounded-lg border py-1.5 px-2 text-center text-xs font-medium transition-all ${
                      storage === s.id
                        ? "border-accent bg-accent/20 text-accent"
                        : "border-white/10 bg-white/5 text-text-muted hover:text-white"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Summary & Price Checkout */}
        <div className="border-t border-white/10 pt-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-muted">Cena całkowita:</span>
            <span className="text-2xl font-bold text-accent font-mono">
              {totalPrice.toLocaleString("pl-PL")} zł
            </span>
          </div>

          {orderStatus && (
            <div className="rounded-lg bg-emerald-500/20 border border-emerald-500/30 p-2 text-center text-xs text-emerald-300">
              {orderStatus}
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={handleCopyConfig}
              className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 py-2.5 text-xs font-semibold text-text-secondary transition-all hover:bg-white/10 hover:text-white"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              {copied ? "Skopiowano JSON!" : "Eksportuj JSON"}
            </button>
            <button
              onClick={handleOrder}
              className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-accent py-2.5 text-xs font-bold text-white transition-all hover:bg-accent-hover shadow-lg shadow-accent/25"
            >
              <ShoppingBag size={14} />
              Zamów Zestaw
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   2. APLIKACJA DO ANALIZY WYDAJNOŚCI STRON
   (Concept 2 - Slug: `analizator-wydajnosci`)
   ═══════════════════════════════════════════════════════════ */

interface Recommendation {
  id: string;
  category: "critical" | "warning" | "good";
  title: string;
  impact: string;
  scoreGain: number;
  fixed: boolean;
  details: string;
}

export function PerformanceAnalyzerPrototype() {
  const [inputUrl, setInputUrl] = useState("https://moja-strona-demo.pl");
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [performanceScore, setPerformanceScore] = useState(82);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [recommendations, setRecommendations] = useState<Recommendation[]>([
    {
      id: "img-opt",
      category: "critical",
      title: "Konwersja obrazów do formatów AVIF / WebP",
      impact: "-1.2s LCP",
      scoreGain: 10,
      fixed: false,
      details: "Wykryto 8 nieskompresowanych plików PNG. Użycie nowocześniejszych formatów obniży wagę o 68%.",
    },
    {
      id: "edge-cache",
      category: "warning",
      title: "Serwowanie zasobów z krawędzi Edge CDN",
      impact: "-120ms TTFB",
      scoreGain: 4,
      fixed: false,
      details: "Brak nagłówka Cache-Control dla statycznych aktywów JavaScript i CSS.",
    },
    {
      id: "cls-font",
      category: "warning",
      title: "Eliminacja przesunięć układu przez font-display: swap",
      impact: "CLS 0.00",
      scoreGain: 4,
      fixed: false,
      details: "Dostosowanie ładowania czcionek zapobiega mignięciu unstyle text (FOUT).",
    },
  ]);

  const steps = [
    "Nawiązywanie połączenia DNS & TLS SSL...",
    "Analiza krytycznej ścieżki renderowania DOM...",
    "Obliczanie wskaźników Core Web Vitals (LCP, INP, CLS)...",
    "Generowanie audytu optymalizacji w czasie rzeczywistym...",
  ];

  const handleStartAudit = () => {
    setIsScanning(true);
    setScanStep(0);
    const interval = setInterval(() => {
      setScanStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(interval);
          setIsScanning(false);
          return prev;
        }
        return prev + 1;
      });
    }, 600);
  };

  const handleFixIssue = (id: string, gain: number) => {
    setRecommendations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, fixed: true } : r))
    );
    setPerformanceScore((prev) => Math.min(100, prev + gain));
  };

  return (
    <div className="flex flex-col bg-[#0a0f0d] text-text-primary rounded-xl overflow-hidden border border-emerald-500/20">
      {/* Top Controls Bar */}
      <div className="p-6 bg-gradient-to-r from-[#0d1612] via-[#09100d] to-[#0c1813] border-b border-emerald-500/15">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Zap size={22} className="text-emerald-400" />
              Analizator Wydajności & Core Web Vitals
            </h3>
            <p className="text-xs text-text-muted mt-1">Symulator testowania szybkości renderowania w czasie rzeczywistym</p>
          </div>

          <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-xl p-1 self-start">
            <button
              onClick={() => setDevice("desktop")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                device === "desktop" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "text-text-muted hover:text-white"
              }`}
            >
              <Monitor size={14} />
              Desktop
            </button>
            <button
              onClick={() => setDevice("mobile")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                device === "mobile" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "text-text-muted hover:text-white"
              }`}
            >
              <Smartphone size={14} />
              Mobile
            </button>
          </div>
        </div>

        {/* Input Bar & Preset Chips */}
        <div className="mt-5 flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Globe size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-400" />
            <input
              type="text"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              placeholder="https://twoja-domena.pl"
              className="w-full rounded-xl border border-white/10 bg-black/50 py-2.5 pl-10 pr-4 text-xs text-white placeholder-text-muted focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 font-mono"
            />
          </div>

          <button
            onClick={handleStartAudit}
            disabled={isScanning}
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-xs font-bold text-black transition-all hover:bg-emerald-400 shadow-lg shadow-emerald-500/20 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw size={14} className={isScanning ? "animate-spin" : ""} />
            {isScanning ? "Analizowanie..." : "Uruchom Audyt Wydajności"}
          </button>
        </div>

        {/* Preset quick chips */}
        <div className="mt-3 flex items-center gap-2 text-[11px] text-text-muted">
          <span>Przetestuj z:</span>
          {["https://moj-sklep.pl", "https://saas-dashboard.io", "https://blog-technologiczny.com"].map((chip) => (
            <button
              key={chip}
              onClick={() => setInputUrl(chip)}
              className="rounded-md bg-white/5 px-2 py-0.5 border border-white/5 hover:border-emerald-500/30 hover:text-emerald-300 transition-colors"
            >
              {chip.replace("https://", "")}
            </button>
          ))}
        </div>
      </div>

      {/* Scan animation step HUD */}
      {isScanning && (
        <div className="p-4 bg-emerald-950/40 border-b border-emerald-500/20 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-emerald-300 font-mono">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            {steps[scanStep]}
          </div>
          <span className="text-text-muted">{scanStep + 1} / {steps.length}</span>
        </div>
      )}

      {/* Main Results Grid */}
      <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Overall Score Dial */}
        <div className="rounded-xl border border-white/10 bg-black/40 p-6 flex flex-col items-center justify-center text-center">
          <div className="relative flex items-center justify-center">
            <svg className="h-36 w-36 transform -rotate-90">
              <circle cx="72" cy="72" r="56" stroke="currentColor" strokeWidth="8" className="text-white/10" fill="transparent" />
              <motion.circle
                cx="72"
                cy="72"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                className={performanceScore >= 90 ? "text-emerald-400" : performanceScore >= 75 ? "text-amber-400" : "text-rose-500"}
                fill="transparent"
                strokeDasharray="351.8"
                strokeDashoffset={351.8 - (351.8 * performanceScore) / 100}
                transition={{ duration: 1 }}
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl font-extrabold text-white font-mono">{performanceScore}</span>
              <span className="text-[10px] text-text-muted uppercase tracking-widest">/ 100</span>
            </div>
          </div>

          <div className="mt-4">
            <div className="text-sm font-semibold text-white">Wynik Ogólny Wydajności</div>
            <p className="text-xs text-text-muted mt-1">Strona spełnia standardy Google Core Web Vitals</p>
          </div>
        </div>

        {/* Web Vitals Grid */}
        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { label: "LCP (Largest Contentful)", value: "0.78s", status: "Znakomity", color: "text-emerald-400" },
            { label: "INP (Interaction Next Paint)", value: "16ms", status: "Szybki", color: "text-emerald-400" },
            { label: "CLS (Cumulative Shift)", value: "0.001", status: "Zero Shift", color: "text-emerald-400" },
            { label: "FCP (First Contentful)", value: "0.35s", status: "Optymalny", color: "text-emerald-400" },
            { label: "TTFB (Time to First Byte)", value: "42ms", status: "Idealny", color: "text-emerald-400" },
            { label: "Speed Index", value: "0.9s", status: "60 FPS", color: "text-emerald-400" },
          ].map((metric) => (
            <div key={metric.label} className="rounded-xl border border-white/10 bg-white/[0.02] p-4 flex flex-col justify-between">
              <span className="text-[11px] text-text-muted">{metric.label}</span>
              <div className="my-2">
                <span className={`text-xl font-bold font-mono ${metric.color}`}>{metric.value}</span>
              </div>
              <span className="text-[10px] font-semibold text-emerald-400/80 bg-emerald-500/10 px-2 py-0.5 rounded-full w-fit">
                {metric.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Optimization Recommendations */}
      <div className="p-6 border-t border-white/10 bg-[#080d0b]">
        <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <ShieldCheck size={16} className="text-emerald-400" />
          Rekomendacje Optymalizacyjne (Interaktywne)
        </h4>

        <div className="space-y-3">
          {recommendations.map((rec) => (
            <div
              key={rec.id}
              className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                rec.fixed
                  ? "border-emerald-500/30 bg-emerald-500/5 opacity-70"
                  : rec.category === "critical"
                  ? "border-rose-500/30 bg-rose-500/5"
                  : "border-amber-500/30 bg-amber-500/5"
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {rec.fixed ? (
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  ) : (
                    <AlertTriangle size={16} className={rec.category === "critical" ? "text-rose-400 shrink-0" : "text-amber-400 shrink-0"} />
                  )}
                  <span className={`text-xs font-semibold ${rec.fixed ? "line-through text-text-muted" : "text-white"}`}>
                    {rec.title}
                  </span>
                </div>
                <p className="text-[11px] text-text-muted pl-6">{rec.details}</p>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                <span className="text-xs font-mono font-bold text-emerald-400">{rec.impact}</span>
                {!rec.fixed ? (
                  <button
                    onClick={() => handleFixIssue(rec.id, rec.scoreGain)}
                    className="rounded-lg bg-emerald-500/20 border border-emerald-500/40 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/30 transition-colors cursor-pointer"
                  >
                    Napraw automatycznie (+{rec.scoreGain} pkt)
                  </button>
                ) : (
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-lg">
                    Zastosowano!
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   3. GŁÓWNY PANEL ZARZĄDZANIA CMS / HEADLESS EDITOR
   (Concept 3 - Slug: `panel-headless-cms`)
   ═══════════════════════════════════════════════════════════ */

interface CMSSection {
  id: string;
  name: string;
  visible: boolean;
  type: string;
}

export function HeadlessCmsPrototype() {
  const [activeTab, setActiveTab] = useState<"structure" | "content" | "theme">("structure");
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [themeMode, setThemeMode] = useState<"dark" | "light" | "neon">("dark");
  const [sections, setSections] = useState<CMSSection[]>([
    { id: "s1", name: "Sekcja Hero Header", visible: true, type: "hero" },
    { id: "s2", name: "Kluczowe Funkcje & Zalety", visible: true, type: "features" },
    { id: "s3", name: "Licznik Statystyk", visible: true, type: "stats" },
    { id: "s4", name: "Opinie Klientów (Testimonials)", visible: true, type: "testimonials" },
    { id: "s5", name: "Formularz Kontaktowy CTA", visible: true, type: "cta" },
  ]);
  const [heroHeading, setHeroHeading] = useState("Twórz Nowoczesne Aplikacje Webowe");
  const [heroSub, setHeroSub] = useState("Szybki rozwój, wydajność 60 FPS i pełne wsparcie SEO.");
  const [ctaText, setCtaText] = useState("Rozpocznij Projekt");
  const [accentColor, setAccentColor] = useState("#8b5cf6");
  const [showJsonModal, setShowJsonModal] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const moveUp = (index: number) => {
    if (index === 0) return;
    const copy = [...sections];
    const temp = copy[index];
    copy[index] = copy[index - 1];
    copy[index - 1] = temp;
    setSections(copy);
  };

  const moveDown = (index: number) => {
    if (index === sections.length - 1) return;
    const copy = [...sections];
    const temp = copy[index];
    copy[index] = copy[index + 1];
    copy[index + 1] = temp;
    setSections(copy);
  };

  const toggleVisibility = (id: string) => {
    setSections(sections.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s)));
  };

  const handleSaveDraft = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <div className="flex flex-col bg-[#0c0a10] text-text-primary rounded-xl overflow-hidden border border-amber-500/20">
      {/* Top CMS Header Toolbar */}
      <div className="p-4 bg-gradient-to-r from-[#140e18] via-[#0f0b13] to-[#120d16] border-b border-amber-500/15 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Layers size={18} className="text-amber-400" />
          <span className="font-bold text-white text-sm">Headless CMS Live Studio</span>
          <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full font-mono">
            v2.4 Live
          </span>
        </div>

        {/* Viewport Switcher */}
        <div className="flex items-center gap-1 bg-black/40 border border-white/10 p-1 rounded-xl">
          <button
            onClick={() => setViewport("desktop")}
            className={`p-1.5 rounded-lg text-xs transition-colors ${viewport === "desktop" ? "bg-amber-500/20 text-amber-300" : "text-text-muted hover:text-white"}`}
            title="Desktop 1200px"
          >
            <Monitor size={15} />
          </button>
          <button
            onClick={() => setViewport("tablet")}
            className={`p-1.5 rounded-lg text-xs transition-colors ${viewport === "tablet" ? "bg-amber-500/20 text-amber-300" : "text-text-muted hover:text-white"}`}
            title="Tablet 768px"
          >
            <Tablet size={15} />
          </button>
          <button
            onClick={() => setViewport("mobile")}
            className={`p-1.5 rounded-lg text-xs transition-colors ${viewport === "mobile" ? "bg-amber-500/20 text-amber-300" : "text-text-muted hover:text-white"}`}
            title="Mobile 375px"
          >
            <Smartphone size={15} />
          </button>
        </div>

        {/* Export JSON & Publish */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowJsonModal(!showJsonModal)}
            className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-text-secondary hover:bg-white/10 hover:text-white transition-colors"
          >
            <Code size={14} />
            API Payload JSON
          </button>
          <button
            onClick={handleSaveDraft}
            className="flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-1.5 text-xs font-bold text-black hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20 cursor-pointer"
          >
            <Sparkles size={14} />
            Zapisz Wersję
          </button>
        </div>
      </div>

      {savedToast && (
        <div className="bg-amber-500/20 border-b border-amber-500/30 p-2 text-center text-xs text-amber-300">
          Zapisano zmiany w szkicu CMS na Edge Network!
        </div>
      )}

      {/* Editor Body */}
      <div className="flex flex-col lg:flex-row min-h-[540px]">
        {/* Left Sidebar Controls */}
        <div className="w-full lg:w-80 p-5 bg-[#0f0d14] border-b lg:border-b-0 lg:border-r border-white/10 space-y-5">
          {/* Sub-tabs */}
          <div className="grid grid-cols-3 gap-1 bg-black/40 border border-white/10 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab("structure")}
              className={`py-1.5 text-[11px] font-semibold rounded-lg transition-colors ${
                activeTab === "structure" ? "bg-amber-500/20 text-amber-300" : "text-text-muted hover:text-white"
              }`}
            >
              Układ
            </button>
            <button
              onClick={() => setActiveTab("content")}
              className={`py-1.5 text-[11px] font-semibold rounded-lg transition-colors ${
                activeTab === "content" ? "bg-amber-500/20 text-amber-300" : "text-text-muted hover:text-white"
              }`}
            >
              Treści
            </button>
            <button
              onClick={() => setActiveTab("theme")}
              className={`py-1.5 text-[11px] font-semibold rounded-lg transition-colors ${
                activeTab === "theme" ? "bg-amber-500/20 text-amber-300" : "text-text-muted hover:text-white"
              }`}
            >
              Wygląd
            </button>
          </div>

          {/* TAB 1: Structure Reordering */}
          {activeTab === "structure" && (
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary">Sekcje Strony</label>
              <div className="space-y-2">
                {sections.map((sec, i) => (
                  <div
                    key={sec.id}
                    className={`flex items-center justify-between rounded-xl border p-2.5 text-xs transition-all ${
                      sec.visible ? "border-white/10 bg-white/5 text-white" : "border-white/5 bg-white/[0.02] text-text-muted"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <button onClick={() => toggleVisibility(sec.id)} className="text-text-muted hover:text-white">
                        {sec.visible ? <Eye size={14} className="text-amber-400" /> : <EyeOff size={14} />}
                      </button>
                      <span className="font-medium text-xs truncate max-w-[130px]">{sec.name}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => moveUp(i)}
                        disabled={i === 0}
                        className="p-1 rounded hover:bg-white/10 text-text-muted hover:text-white disabled:opacity-30"
                      >
                        <MoveUp size={12} />
                      </button>
                      <button
                        onClick={() => moveDown(i)}
                        disabled={i === sections.length - 1}
                        className="p-1 rounded hover:bg-white/10 text-text-muted hover:text-white disabled:opacity-30"
                      >
                        <MoveDown size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: Live Content Form */}
          {activeTab === "content" && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-text-secondary">Nagłówek Główny (Hero)</label>
                <input
                  type="text"
                  value={heroHeading}
                  onChange={(e) => setHeroHeading(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-black/50 p-2.5 text-xs text-white focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-text-secondary">Podtytuł</label>
                <textarea
                  value={heroSub}
                  onChange={(e) => setHeroSub(e.target.value)}
                  rows={3}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-black/50 p-2.5 text-xs text-white focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-text-secondary">Przycisk CTA</label>
                <input
                  type="text"
                  value={ctaText}
                  onChange={(e) => setCtaText(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-black/50 p-2.5 text-xs text-white focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* TAB 3: Theme Controls */}
          {activeTab === "theme" && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-text-secondary">Kolor Wiodący (Accent)</label>
                <div className="mt-2 flex gap-2">
                  {["#8b5cf6", "#06b6d4", "#f59e0b", "#f43f5e", "#10b981"].map((c) => (
                    <button
                      key={c}
                      onClick={() => setAccentColor(c)}
                      style={{ backgroundColor: c }}
                      className={`h-7 w-7 rounded-full cursor-pointer transition-transform ${
                        accentColor === c ? "ring-2 ring-white scale-110" : "opacity-70 hover:opacity-100"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-text-secondary">Motyw Graficzny</label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {[
                    { id: "dark", label: "Ciemny" },
                    { id: "light", label: "Jasny" },
                    { id: "neon", label: "Neon" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setThemeMode(m.id as any)}
                      className={`rounded-xl border py-2 text-center text-xs font-medium transition-all ${
                        themeMode === m.id
                          ? "border-amber-400 bg-amber-400/20 text-amber-300"
                          : "border-white/10 bg-white/5 text-text-muted hover:text-white"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Frame Live Preview */}
        <div className="flex-1 p-6 bg-[#08070b] flex items-center justify-center overflow-x-auto">
          <div
            className={`transition-all duration-500 rounded-2xl border border-white/20 overflow-hidden shadow-2xl ${
              viewport === "desktop"
                ? "w-full max-w-2xl"
                : viewport === "tablet"
                ? "w-[440px]"
                : "w-[300px]"
            }`}
            style={{
              backgroundColor: themeMode === "light" ? "#f8fafc" : themeMode === "neon" ? "#060812" : "#0d0c14",
              color: themeMode === "light" ? "#0f172a" : "#f8fafc",
            }}
          >
            {/* Mock Preview Nav */}
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between text-xs">
              <span className="font-bold flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accentColor }} />
                Podgląd na żywo
              </span>
              <div className="flex gap-3 text-[10px] opacity-70">
                <span>O nas</span>
                <span>Usługi</span>
                <span>Kontakt</span>
              </div>
            </div>

            {/* Render active sections */}
            <div className="p-6 space-y-6">
              {sections.map((sec) => {
                if (!sec.visible) return null;

                if (sec.type === "hero") {
                  return (
                    <div key={sec.id} className="text-center space-y-3 py-4">
                      <h2 className="text-xl font-bold tracking-tight">{heroHeading}</h2>
                      <p className="text-xs opacity-75 max-w-md mx-auto">{heroSub}</p>
                      <button
                        style={{ backgroundColor: accentColor }}
                        className="rounded-xl px-5 py-2 text-xs font-bold text-white shadow-lg cursor-pointer transition-transform hover:scale-105"
                      >
                        {ctaText}
                      </button>
                    </div>
                  );
                }

                if (sec.type === "features") {
                  return (
                    <div key={sec.id} className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                      <div className="rounded-xl bg-white/5 p-3 border border-white/10 text-left">
                        <Zap size={16} style={{ color: accentColor }} className="mb-1" />
                        <div className="text-xs font-semibold">Szybkość 60 FPS</div>
                        <div className="text-[10px] opacity-60">Optymalne renderowanie</div>
                      </div>
                      <div className="rounded-xl bg-white/5 p-3 border border-white/10 text-left">
                        <ShieldCheck size={16} style={{ color: accentColor }} className="mb-1" />
                        <div className="text-xs font-semibold">Bezpieczeństwo</div>
                        <div className="text-[10px] opacity-60">API Edge Endpoints</div>
                      </div>
                    </div>
                  );
                }

                if (sec.type === "stats") {
                  return (
                    <div key={sec.id} className="flex justify-around border-t border-white/10 pt-4 text-center">
                      <div>
                        <div className="text-lg font-bold font-mono" style={{ color: accentColor }}>99.9%</div>
                        <div className="text-[9px] opacity-60">Uptime API</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold font-mono" style={{ color: accentColor }}>&lt;15ms</div>
                        <div className="text-[9px] opacity-60">Opóźnienie</div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={sec.id} className="rounded-xl border border-white/10 p-3 text-center text-xs opacity-60">
                    Moduł: {sec.name}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* JSON Payload Modal */}
      {showJsonModal && (
        <div className="p-4 bg-[#07060a] border-t border-white/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-amber-300 font-semibold">GraphQL / REST JSON Payload:</span>
            <button onClick={() => setShowJsonModal(false)} className="text-xs text-text-muted hover:text-white">
              Zamknij ✕
            </button>
          </div>
          <pre className="p-3 rounded-xl bg-black border border-white/10 text-[10px] font-mono text-emerald-400 overflow-x-auto">
            {JSON.stringify(
              {
                page: "home",
                theme: themeMode,
                accentColor,
                hero: { heading: heroHeading, subtitle: heroSub, cta: ctaText },
                activeSections: sections.filter((s) => s.visible).map((s) => s.type),
              },
              null,
              2
            )}
          </pre>
        </div>
      )}
    </div>
  );
}


export default function App() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa] p-4 sm:p-8">
      <HeadlessCmsPrototype />
    </div>
  );
}
