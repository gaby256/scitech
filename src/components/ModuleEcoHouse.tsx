import React, { useEffect, useState } from 'react';
import {
  CloudRain,
  Droplets,
  Leaf,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react';
import { BadgeId } from '../types/scitech';

interface ModuleEcoHouseProps {
  awardAction: (actionId: string, xpAmount: number, label: string) => void;
  unlockBadge: (badgeId: BadgeId) => void;
}

interface HomeDevice {
  name: string;
  watts: number;
  thresholdKw: number;
}

const HOME_DEVICES: HomeDevice[] = [
  { name: 'Iluminación LED', watts: 120, thresholdKw: 0.3 },
  { name: 'Router y Sensores IoT', watts: 60, thresholdKw: 0.5 },
  { name: 'Bomba de Filtrado', watts: 240, thresholdKw: 1.0 },
  { name: 'Nevera Eco-Inverter', watts: 450, thresholdKw: 1.8 },
  { name: 'Estación de Trabajo', watts: 320, thresholdKw: 2.6 },
  { name: 'Ventilación Natural', watts: 380, thresholdKw: 3.4 },
  { name: 'Lavadora Eficiente', watts: 750, thresholdKw: 4.3 },
  { name: 'Cargador Movilidad Eléctrica', watts: 900, thresholdKw: 5.2 },
];

export const ModuleEcoHouse: React.FC<ModuleEcoHouseProps> = ({ awardAction, unlockBadge }) => {
  const [solarRadiation, setSolarRadiation] = useState(72); // % (0 - 100)
  const [rainIntensity, setRainIntensity] = useState(64); // % (0 - 100)
  const [irrigationSplit, setIrrigationSplit] = useState(55); // % to plant irrigation, remainder to home cleaning

  const cleaningSplit = 100 - irrigationSplit;

  // Solar Calculations
  const solarPowerKw = Number(((solarRadiation / 100) * 6.0).toFixed(2));
  const dailyEnergyKwh = Number((solarPowerKw * 4.8).toFixed(1));
  const poweredDevices = HOME_DEVICES.filter((d) => solarPowerKw >= d.thresholdKw);
  const co2SavedMonthly = Math.round(dailyEnergyKwh * 30 * 0.42); // ~0.42 kg CO2 per kWh

  // Rainwater & Filtration Calculations
  const collectedLiters = Math.round(rainIntensity * 8.5); // up to 850 L
  const filterLossRate = rainIntensity > 85 ? 0.08 : 0.05; // slight overflow at extreme rain
  const filteredLiters = Math.round(collectedLiters * (1 - filterLossRate));
  const tankLevelPercent = Math.min(100, Math.round((filteredLiters / 800) * 100));

  const irrigationLiters = Math.round((filteredLiters * irrigationSplit) / 100);
  const cleaningLiters = filteredLiters - irrigationLiters;

  // Hydric efficiency peaks when rain > 20% and balance between irrigation & cleaning stays practical (25%-75%)
  const balancePenalty = Math.abs(irrigationSplit - 50) * 0.35;
  const rainFactor = rainIntensity === 0 ? 0 : Math.min(100, 70 + rainIntensity * 0.3);
  const hydricEfficiency =
    rainIntensity === 0
      ? 0
      : Math.max(20, Math.min(98, Math.round(rainFactor - balancePenalty)));

  useEffect(() => {
    if (solarRadiation >= 65 && hydricEfficiency >= 80) {
      awardAction('eco_optimal_balance', 60, 'Casa Eco-Friendly en equilibrio óptimo');
      unlockBadge('ecotech');
    }
  }, [solarRadiation, hydricEfficiency, awardAction, unlockBadge]);

  const applyPreset = (solar: number, rain: number, split: number) => {
    setSolarRadiation(solar);
    setRainIntensity(rain);
    setIrrigationSplit(split);
  };

  // Circular Gauge SVG math
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (hydricEfficiency / 100) * circumference;

  const isSolarActive = solarRadiation > 15;
  const isRainActive = rainIntensity > 10;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-emerald-400">Módulo 3 · Instrumento Tecnológico IoT</p>
          <h2 className="text-2xl font-bold tracking-tight text-white [text-wrap:balance]">
            Simulador Casa Eco-Friendly
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => applyPreset(80, 60, 50)}
            className="min-h-[40px] rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 whitespace-nowrap"
          >
            Día Ideal
          </button>
          <button
            type="button"
            onClick={() => applyPreset(25, 90, 40)}
            className="min-h-[40px] rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 whitespace-nowrap"
          >
            Tormenta
          </button>
          <button
            type="button"
            onClick={() => applyPreset(72, 64, 55)}
            aria-label="Restablecer valores"
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-300 transition-colors hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Two-Zone Simulation Layout */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Interactive Architectural SVG Stage */}
        <section
          aria-label="Diagrama interactivo de la Casa Eco-Friendly"
          className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-white">Esquema Activo de Energía y Agua</h3>
            <span className="font-mono-tabular text-xs text-slate-400">
              {isSolarActive ? 'Captación Solar Activa' : 'Reserva Solar Baja'} ·{' '}
              {isRainActive ? 'Captación Pluvial Activa' : 'Sin Lluvia'}
            </span>
          </div>

          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-3">
            <svg
              viewBox="0 0 640 360"
              className="h-auto w-full"
              role="img"
              aria-label="Representación interactiva de casa eco-friendly con paneles solares, canales de lluvia, tanque de filtrado, riego de plantas y área de limpieza"
            >
              {/* Sky & Sun */}
              <circle
                cx="95"
                cy="62"
                r={18 + solarRadiation * 0.14}
                fill="#F59E0B"
                fillOpacity={0.25 + (solarRadiation / 100) * 0.75}
              />
              <circle
                cx="95"
                cy="62"
                r="16"
                fill="#FBBF24"
                fillOpacity={0.35 + (solarRadiation / 100) * 0.65}
              />

              {/* Solar Rays */}
              {isSolarActive && (
                <g stroke="#F59E0B" strokeWidth="2.2" strokeDasharray="6 6" strokeOpacity={0.35 + (solarRadiation / 100) * 0.6}>
                  <line x1="120" y1="74" x2="245" y2="115" />
                  <line x1="115" y1="90" x2="285" y2="130" />
                  <line x1="104" y1="102" x2="215" y2="132" />
                </g>
              )}

              {/* Rain Clouds & Drops */}
              <g opacity={0.3 + (rainIntensity / 100) * 0.7}>
                <path
                  d="M445 58 C445 45 458 36 472 39 C478 27 498 25 510 35 C524 33 538 44 536 58 Z"
                  fill="#38BDF8"
                  fillOpacity="0.35"
                  stroke="#38BDF8"
                  strokeWidth="1.5"
                />
                {isRainActive && (
                  <g stroke="#06B6D4" strokeWidth="2" strokeLinecap="round">
                    <line x1="462" y1="70" x2="456" y2={84 + (rainIntensity / 100) * 14} />
                    <line x1="486" y1="68" x2="480" y2={86 + (rainIntensity / 100) * 16} />
                    <line x1="510" y1="70" x2="504" y2={84 + (rainIntensity / 100) * 14} />
                    {rainIntensity > 50 && (
                      <>
                        <line x1="474" y1="88" x2="468" y2="108" />
                        <line x1="498" y1="90" x2="492" y2="110" />
                      </>
                    )}
                  </g>
                )}
              </g>

              {/* Base Platform */}
              <rect x="45" y="295" width="550" height="24" rx="8" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
              <text x="320" y="311" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                CASA ECO-FRIENDLY · ENERGÍA SOLAR + AGUA LLUVIA + LIMPIEZA
              </text>

              {/* House Structure */}
              <polygon points="180,155 320,76 460,155" fill="#1E293B" stroke="#475569" strokeWidth="2" />
              <rect x="200" y="155" width="240" height="140" fill="#0F172A" stroke="#475569" strokeWidth="2" />

              {/* Interior Rooms & Smart Lighting */}
              <rect x="215" y="170" width="96" height="52" rx="6" fill="#1E293B" />
              <rect
                x="225"
                y="180"
                width="32"
                height="26"
                rx="3"
                fill={poweredDevices.length >= 1 ? '#FDE68A' : '#334155'}
                fillOpacity={poweredDevices.length >= 1 ? 0.85 : 0.6}
              />
              <rect
                x="329"
                y="170"
                width="96"
                height="52"
                rx="6"
                fill="#1E293B"
              />
              <rect
                x="345"
                y="180"
                width="64"
                height="26"
                rx="3"
                fill={poweredDevices.length >= 4 ? '#38BDF8' : '#334155'}
                fillOpacity={poweredDevices.length >= 4 ? 0.55 : 0.5}
              />

              {/* Lower Living Room + Battery Inverter */}
              <rect x="215" y="232" width="142" height="52" rx="6" fill="#1E293B" />
              <rect x="369" y="232" width="56" height="52" rx="6" fill="#1E293B" stroke="#F59E0B" strokeOpacity={isSolarActive ? 0.8 : 0.3} strokeWidth="1.5" />
              <text x="397" y="254" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="bold" fontFamily="monospace">
                {solarPowerKw}kW
              </text>
              <text x="397" y="270" textAnchor="middle" fill="#94A3B8" fontSize="8">
                INVERSOR
              </text>

              {/* Solar Panels on Left Roof Slope */}
              <polygon
                points="210,140 315,82 332,94 227,152"
                fill={isSolarActive ? '#0284C7' : '#334155'}
                stroke="#38BDF8"
                strokeWidth="1.5"
              />
              <line x1="252" y1="118" x2="269" y2="130" stroke="#7DD3FC" strokeWidth="1" />
              <line x1="286" y1="99" x2="303" y2="111" stroke="#7DD3FC" strokeWidth="1" />

              {/* Energy wire from Solar Panel to Inverter */}
              <path
                d="M275 134 L275 162 L397 162 L397 232"
                fill="none"
                stroke="#F59E0B"
                strokeWidth={isSolarActive ? '3' : '1.5'}
                strokeOpacity={isSolarActive ? 0.9 : 0.25}
                strokeDasharray={isSolarActive ? '5 4' : undefined}
              />

              {/* Roof Rain Gutters (Canales de techo) on Right Slope */}
              <line x1="322" y1="82" x2="462" y2="156" stroke="#06B6D4" strokeWidth="4" strokeLinecap="round" />
              <path
                d="M462 156 L488 156 L488 214"
                fill="none"
                stroke="#06B6D4"
                strokeWidth={isRainActive ? '4' : '2'}
                strokeOpacity={isRainActive ? 0.95 : 0.35}
              />

              {/* Storage & Filtration Tank */}
              <rect x="466" y="214" width="46" height="78" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
              <rect
                x="470"
                y={288 - (tankLevelPercent / 100) * 66}
                width="38"
                height={(tankLevelPercent / 100) * 66}
                rx="4"
                fill="#06B6D4"
                fillOpacity="0.7"
              />
              <text x="489" y="206" textAnchor="middle" fill="#7DD3FC" fontSize="9" fontWeight="600">
                TANQUE {tankLevelPercent}%
              </text>

              {/* Pipe 1: Tank to Plant Irrigation (Left garden) */}
              <path
                d="M466 280 L145 280"
                fill="none"
                stroke="#10B981"
                strokeWidth={isRainActive && irrigationSplit > 0 ? 2 + (irrigationSplit / 100) * 3 : 1.5}
                strokeOpacity={isRainActive && irrigationSplit > 0 ? 0.9 : 0.25}
                strokeDasharray="6 4"
              />

              {/* Plants / Garden */}
              <g transform="translate(72, 248)">
                <rect x="0" y="34" width="110" height="13" rx="4" fill="#064E3B" />
                {[18, 48, 78].map((px) => (
                  <g key={px} transform={`translate(${px}, 0)`}>
                    <line x1="10" y1="34" x2="10" y2="14" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
                    <ellipse
                      cx="4"
                      cy="18"
                      rx="7"
                      ry="4"
                      transform="rotate(-25 4 18)"
                      fill={irrigationLiters > 50 ? '#34D399' : '#059669'}
                    />
                    <ellipse
                      cx="16"
                      cy="16"
                      rx="7"
                      ry="4"
                      transform="rotate(25 16 16)"
                      fill={irrigationLiters > 50 ? '#34D399' : '#059669'}
                    />
                  </g>
                ))}
                <text x="55" y="-4" textAnchor="middle" fill="#6EE7B7" fontSize="9" fontWeight="600">
                  RIEGO: {irrigationLiters} L
                </text>
              </g>

              {/* Pipe 2: Tank to Cleaning Station (Right) */}
              <path
                d="M512 272 L546 272"
                fill="none"
                stroke="#38BDF8"
                strokeWidth={isRainActive && cleaningSplit > 0 ? 2 + (cleaningSplit / 100) * 3 : 1.5}
                strokeOpacity={isRainActive && cleaningSplit > 0 ? 0.9 : 0.25}
              />
              <rect x="546" y="236" width="40" height="58" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
              <circle cx="566" cy="256" r="8" fill="#06B6D4" fillOpacity={cleaningLiters > 30 ? 0.85 : 0.25} />
              <text x="566" y="228" textAnchor="middle" fill="#7DD3FC" fontSize="9" fontWeight="600">
                LIMPIEZA: {cleaningLiters} L
              </text>
            </svg>
          </div>

          {/* Live Telemetry Bento Strip */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Zap className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>Generación</span>
              </div>
              <p className="font-mono-tabular mt-1 text-lg font-bold text-amber-400">{dailyEnergyKwh} kWh</p>
              <p className="text-[11px] text-slate-500">por día</p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Leaf className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>CO₂ Ahorrado</span>
              </div>
              <p className="font-mono-tabular mt-1 text-lg font-bold text-emerald-400">{co2SavedMonthly} kg</p>
              <p className="text-[11px] text-slate-500">mensuales</p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Droplets className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                <span>Agua Filtrada</span>
              </div>
              <p className="font-mono-tabular mt-1 text-lg font-bold text-cyan-400">{filteredLiters} L</p>
              <p className="text-[11px] text-slate-500">de {collectedLiters} L captados</p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Lightbulb className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>Dispositivos</span>
              </div>
              <p className="font-mono-tabular mt-1 text-lg font-bold text-white">
                {poweredDevices.length}/{HOME_DEVICES.length}
              </p>
              <p className="text-[11px] text-slate-500">alimentados</p>
            </div>
          </div>
        </section>

        {/* Controls & Real-Time Metrics Deck */}
        <section
          aria-label="Panel de control IoT de la Casa Eco-Friendly"
          className="space-y-4 lg:col-span-5"
        >
          {/* Solar Control Card */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="solar-slider" className="flex items-center gap-2 text-sm font-semibold text-white">
                <Sun className="h-5 w-5 text-amber-400" aria-hidden="true" />
                <span>Control de Radiación Solar</span>
              </label>
              <span className="font-mono-tabular text-sm font-bold text-amber-400">
                {solarRadiation}% ({solarPowerKw} kW)
              </span>
            </div>

            <input
              id="solar-slider"
              type="range"
              min={0}
              max={100}
              value={solarRadiation}
              onChange={(e) => setSolarRadiation(Number(e.target.value))}
              className="eco-slider mt-3 w-full text-amber-400"
              style={{
                background: `linear-gradient(to right, #F59E0B ${solarRadiation}%, #1E293B ${solarRadiation}%)`,
              }}
            />

            <div className="mt-4">
              <p className="text-xs font-medium text-slate-400">
                Dispositivos alimentados en tiempo real:
              </p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {HOME_DEVICES.map((device) => {
                  const isOn = solarPowerKw >= device.thresholdKw;
                  return (
                    <div
                      key={device.name}
                      className={`flex items-center justify-between rounded-xl border px-2.5 py-2 text-[11px] transition-colors ${
                        isOn
                          ? 'border-amber-500/35 bg-amber-950/20 text-amber-100'
                          : 'border-slate-800 bg-slate-950/50 text-slate-500'
                      }`}
                    >
                      <span className="truncate pr-1">{device.name}</span>
                      <span className="font-mono-tabular shrink-0 font-semibold">
                        {isOn ? 'ON' : 'OFF'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Rain & Water Distribution Card */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="rain-slider" className="flex items-center gap-2 text-sm font-semibold text-white">
                <CloudRain className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                <span>Lluvia y Canales de Techo</span>
              </label>
              <span className="font-mono-tabular text-sm font-bold text-cyan-400">
                {rainIntensity} mm/h
              </span>
            </div>

            <input
              id="rain-slider"
              type="range"
              min={0}
              max={100}
              value={rainIntensity}
              onChange={(e) => setRainIntensity(Number(e.target.value))}
              className="eco-slider mt-3 w-full text-cyan-400"
              style={{
                background: `linear-gradient(to right, #06B6D4 ${rainIntensity}%, #1E293B ${rainIntensity}%)`,
              }}
            />

            <div className="mt-5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <label htmlFor="split-slider" className="font-semibold text-white">
                  Distribución del Agua Filtrada
                </label>
                <span className="font-mono-tabular text-emerald-400">
                  {irrigationSplit}% Riego · {cleaningSplit}% Limpieza
                </span>
              </div>

              <input
                id="split-slider"
                type="range"
                min={10}
                max={90}
                value={irrigationSplit}
                onChange={(e) => setIrrigationSplit(Number(e.target.value))}
                className="eco-slider mt-3 w-full text-emerald-400"
                style={{
                  background: `linear-gradient(to right, #10B981 ${irrigationSplit}%, #06B6D4 ${irrigationSplit}%)`,
                }}
              />
            </div>

            {/* Circular Gauge for Hydric Efficiency */}
            <div className="mt-5 flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-3.5">
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                <svg className="h-24 w-24 -rotate-90" viewBox="0 0 96 96" aria-hidden="true">
                  <circle cx="48" cy="48" r={radius} stroke="#1E293B" strokeWidth="8" fill="none" />
                  <circle
                    cx="48"
                    cy="48"
                    r={radius}
                    stroke={hydricEfficiency >= 80 ? '#10B981' : '#06B6D4'}
                    strokeWidth="8"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-300"
                  />
                </svg>
                <span className="font-mono-tabular absolute text-lg font-bold text-white">
                  {hydricEfficiency}%
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-white">Eficiencia Hídrica</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {hydricEfficiency >= 80
                    ? 'Aprovechamiento óptimo entre riego de plantas y limpieza con agua reciclada.'
                    : rainIntensity === 0
                      ? 'Aumenta el control de lluvia para activar los canales y llenar el tanque.'
                      : 'Equilibra el porcentaje entre riego y limpieza cerca del 50/50 para maximizar eficiencia.'}
                </p>
                <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Meta insignia: Solar ≥ 65% y Eficiencia ≥ 80%</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
