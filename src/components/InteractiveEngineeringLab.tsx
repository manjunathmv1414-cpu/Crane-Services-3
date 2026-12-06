import { useState } from 'react';
import { ArrowUpRight, Compass, MoveVertical, RotateCcw } from 'lucide-react';
import { ENGINEERING_LAB_HOTSPOTS } from '../data/siteData';
import { AppLink } from '../lib/router';

export function InteractiveEngineeringLab() {
  const [activeId, setActiveId] = useState<string>(ENGINEERING_LAB_HOTSPOTS[0].id);
  const [boomAngle, setBoomAngle] = useState<number>(48); // visual schematic angle in degrees (32–68)
  const [cableExtension, setCableExtension] = useState<number>(48); // visual cable drop percentage (20–80)

  const activeHotspot =
    ENGINEERING_LAB_HOTSPOTS.find((h) => h.id === activeId) || ENGINEERING_LAB_HOTSPOTS[0];

  // Calculate crisp geometric coordinates for the interactive crane boom & lifting cable
  const pivotX = 248;
  const pivotY = 338;
  const boomLen = 370;
  const rad = (boomAngle * Math.PI) / 180;
  const tipX = Math.round(pivotX + Math.cos(rad) * boomLen);
  const tipY = Math.round(pivotY - Math.sin(rad) * boomLen);

  // Hook & Load position suspended vertically beneath boom tip
  const minDrop = 46;
  const maxDrop = Math.max(85, 365 - tipY);
  const dropLen = Math.round(minDrop + ((cableExtension - 20) / 60) * (maxDrop - minDrop));
  const hookY = tipY + dropLen;
  const loadY = hookY + 34;

  // Dynamic hotspot positions that follow the live mechanical crane geometry
  const getHotspotCoords = (id: string) => {
    switch (id) {
      case 'crane-structure':
        return { x: pivotX - 24, y: pivotY + 26 };
      case 'boom-movement':
        return { x: Math.round((pivotX + tipX) / 2), y: Math.round((pivotY + tipY) / 2) };
      case 'lifting-hook':
        return { x: tipX, y: hookY };
      case 'load-positioning':
        return { x: tipX, y: loadY + 20 };
      case 'equipment-requirements':
        return { x: pivotX + 68, y: pivotY - 12 };
      case 'site-access':
        return { x: 118, y: 404 };
      default:
        return { x: pivotX, y: pivotY };
    }
  };

  const resetSchematic = () => {
    setBoomAngle(48);
    setCableExtension(48);
  };

  return (
    <section
      id="engineering-lab"
      aria-labelledby="engineering-lab-heading"
      className="relative bg-[#030712] text-white border-y border-white/10 overflow-hidden"
    >
      {/* Royal Engineering Purple technical blueprint grid background */}
      <div className="absolute inset-0 blueprint-grid-purple opacity-75 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -right-40 top-12 w-[520px] h-[520px] bg-[#4C1D95]/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
        {/* Header Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase text-[#DCED31] mb-4">
              <span>05</span>
              <span aria-hidden="true">/</span>
              <span>Interactive Engineering Lab</span>
            </div>
            <h2
              id="engineering-lab-heading"
              className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.05]"
            >
              Inspect the Geometry Behind Every Controlled Lift.
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="text-white/75 text-base leading-relaxed">
              Select any mechanical hotspot on the isometric crane diagram or adjust boom angle and hook elevation to
              explore key structural, rigging, and site-access factors reviewed during lift planning.
            </p>
            <p className="font-mono text-xs text-white/55">
              Schematic visual model only — actual crane configuration and operating charts are confirmed per project assessment.
            </p>
          </div>
        </div>

        {/* Main Lab Workspace: Interactive Schematic (8 cols) + Engineering Dossier Panel (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 8 Columns: Interactive 3D-Isometric Crane Canvas */}
          <div className="lg:col-span-8 bg-[#070B19] border border-[#4C1D95]/70 flex flex-col justify-between">
            {/* Top Mechanical Control Bar */}
            <div className="px-5 py-4 border-b border-white/10 bg-[#030712]/80 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-6">
                <label className="flex items-center gap-3 text-xs font-mono text-white/80">
                  <Compass className="w-4 h-4 text-[#DCED31] shrink-0" aria-hidden="true" />
                  <span className="uppercase tracking-wider whitespace-nowrap">Boom Angle</span>
                  <input
                    type="range"
                    min={32}
                    max={66}
                    value={boomAngle}
                    onChange={(e) => setBoomAngle(Number(e.target.value))}
                    className="w-24 sm:w-32 accent-[#F7C800] cursor-pointer"
                    aria-label="Adjust schematic boom angle"
                  />
                  <span className="tabular-nums text-[#F7C800] w-8">{boomAngle}°</span>
                </label>

                <label className="flex items-center gap-3 text-xs font-mono text-white/80">
                  <MoveVertical className="w-4 h-4 text-[#DCED31] shrink-0" aria-hidden="true" />
                  <span className="uppercase tracking-wider whitespace-nowrap">Hook Line</span>
                  <input
                    type="range"
                    min={20}
                    max={80}
                    value={cableExtension}
                    onChange={(e) => setCableExtension(Number(e.target.value))}
                    className="w-24 sm:w-32 accent-[#DCED31] cursor-pointer"
                    aria-label="Adjust schematic hook elevation"
                  />
                </label>
              </div>

              <button
                type="button"
                onClick={resetSchematic}
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-white/70 hover:text-[#DCED31] transition-colors px-2.5 py-1.5 border border-white/15 hover:border-[#DCED31]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset View</span>
              </button>
            </div>

            {/* Interactive SVG 3D-Projected Technical Illustration */}
            <div className="relative p-3 sm:p-5">
              <svg
                viewBox="0 0 800 470"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Interactive crane engineering diagram with six selectable lifting hotspots"
              >
                <defs>
                  <linearGradient id="boomMetal" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F7C800" />
                    <stop offset="100%" stopColor="#C99F00" />
                  </linearGradient>
                  <linearGradient id="purpleWash" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#4C1D95" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#030712" stopOpacity="0.05" />
                  </linearGradient>
                  <pattern id="isoGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(76,29,149,0.28)" strokeWidth="1" />
                  </pattern>
                </defs>

                {/* Isometric Ground Plane & Technical Axes */}
                <rect x="0" y="0" width="800" height="470" fill="url(#isoGrid)" />
                <polygon points="40,425 220,365 760,365 690,445 40,445" fill="url(#purpleWash)" stroke="rgba(76,29,149,0.65)" strokeWidth="1" />

                {/* Site Access Approach Corridor Lines */}
                <line x1="40" y1="404" x2="210" y2="404" stroke="#DCED31" strokeWidth="1.5" strokeDasharray="6 4" />
                <path d="M60 398 L72 404 L60 410" fill="none" stroke="#DCED31" strokeWidth="1.5" />
                <text x="54" y="388" fill="#DCED31" fontSize="10" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.2">
                  APPROACH AXIS
                </text>

                {/* Working Radius Measurement Projection */}
                <line x1={pivotX} y1="425" x2={tipX} y2="425" stroke="#F7C800" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1={pivotX} y1="416" x2={pivotX} y2="434" stroke="#F7C800" strokeWidth="1.5" />
                <line x1={tipX} y1="416" x2={tipX} y2="434" stroke="#F7C800" strokeWidth="1.5" />
                <text
                  x={(pivotX + tipX) / 2}
                  y="444"
                  textAnchor="middle"
                  fill="#F7C800"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="1.4"
                >
                  WORKING RADIUS ENVELOPE
                </text>

                {/* Boom Elevation Arc Indicator */}
                <path
                  d={`M ${pivotX + 86} ${pivotY} A 86 86 0 0 0 ${pivotX + Math.cos(rad) * 86} ${pivotY - Math.sin(rad) * 86}`}
                  fill="none"
                  stroke="#DCED31"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />

                {/* Crane Carrier Chassis (3D Isometric Extrusion) */}
                <g>
                  {/* Outrigger Stabilizer Pads */}
                  <polygon points="154,398 188,398 196,408 148,408" fill="#4C1D95" stroke="#DCED31" strokeWidth="1" />
                  <polygon points="314,398 352,398 360,408 308,408" fill="#4C1D95" stroke="#DCED31" strokeWidth="1" />
                  <line x1="176" y1="382" x2="172" y2="398" stroke="#F7C800" strokeWidth="5" />
                  <line x1="330" y1="382" x2="334" y2="398" stroke="#F7C800" strokeWidth="5" />

                  {/* Main Lower Carrier Body */}
                  <polygon points="168,360 338,360 350,382 160,382" fill="#242631" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
                  <polygon points="338,360 354,348 364,370 350,382" fill="#171923" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
                  {/* Carrier Wheels */}
                  {[192, 224, 266, 298, 326].map((cx) => (
                    <g key={cx}>
                      <circle cx={cx} cy="388" r="12" fill="#030712" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
                      <circle cx={cx} cy="388" r="4.5" fill="#F7C800" />
                    </g>
                  ))}

                  {/* Slewing Upper Turntable & Operator Cab */}
                  <rect x="208" y="324" width="96" height="36" fill="#1E202C" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
                  {/* Counterweight Stack */}
                  <rect x="184" y="326" width="24" height="30" fill="#4C1D95" stroke="#F7C800" strokeWidth="1.2" />
                  <line x1="184" y1="336" x2="208" y2="336" stroke="#F7C800" strokeWidth="1" />
                  <line x1="184" y1="346" x2="208" y2="346" stroke="#F7C800" strokeWidth="1" />
                  {/* Operator Cab Window */}
                  <polygon points="274,328 300,328 304,352 274,352" fill="#030712" stroke="#DCED31" strokeWidth="1.2" />
                </g>

                {/* Hydraulic Luffing Cylinder */}
                <line
                  x1={pivotX + 34}
                  y1={pivotY + 6}
                  x2={pivotX + Math.cos(rad) * 145}
                  y2={pivotY - Math.sin(rad) * 145 + 10}
                  stroke="#94A3B8"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <line
                  x1={pivotX + 34}
                  y1={pivotY + 6}
                  x2={pivotX + Math.cos(rad) * 95}
                  y2={pivotY - Math.sin(rad) * 95 + 8}
                  stroke="#4C1D95"
                  strokeWidth="10"
                  strokeLinecap="square"
                />

                {/* Telescopic Steel Boom (Multi-Section Isometric Vector) */}
                <g>
                  {/* Base Boom Section */}
                  <line
                    x1={pivotX}
                    y1={pivotY}
                    x2={pivotX + Math.cos(rad) * 185}
                    y2={pivotY - Math.sin(rad) * 185}
                    stroke="#F7C800"
                    strokeWidth="22"
                    strokeLinecap="square"
                  />
                  {/* Mid Telescopic Section */}
                  <line
                    x1={pivotX + Math.cos(rad) * 185}
                    y1={pivotY - Math.sin(rad) * 185}
                    x2={pivotX + Math.cos(rad) * 290}
                    y2={pivotY - Math.sin(rad) * 290}
                    stroke="#242631"
                    strokeWidth="16"
                    strokeLinecap="square"
                  />
                  <line
                    x1={pivotX + Math.cos(rad) * 185}
                    y1={pivotY - Math.sin(rad) * 185}
                    x2={pivotX + Math.cos(rad) * 290}
                    y2={pivotY - Math.sin(rad) * 290}
                    stroke="#F7C800"
                    strokeWidth="2"
                  />
                  {/* Fly Telescopic Section */}
                  <line
                    x1={pivotX + Math.cos(rad) * 290}
                    y1={pivotY - Math.sin(rad) * 290}
                    x2={tipX}
                    y2={tipY}
                    stroke="url(#boomMetal)"
                    strokeWidth="11"
                    strokeLinecap="square"
                  />
                  {/* Boom Sheave Head */}
                  <circle cx={tipX} cy={tipY} r="9" fill="#030712" stroke="#F7C800" strokeWidth="2.5" />
                  <circle cx={pivotX} cy={pivotY} r="7" fill="#030712" stroke="#DCED31" strokeWidth="2" />
                </g>

                {/* Hoist Wire Ropes (Dual-Line Animated Tension Cable) */}
                <line x1={tipX - 3} y1={tipY + 8} x2={tipX - 3} y2={hookY - 12} stroke="#E2E8F0" strokeWidth="1.5" />
                <line x1={tipX + 3} y1={tipY + 8} x2={tipX + 3} y2={hookY - 12} stroke="#E2E8F0" strokeWidth="1.5" />

                {/* Vertical Load Path Guideline */}
                <line
                  x1={tipX}
                  y1={loadY + 34}
                  x2={tipX}
                  y2={425}
                  stroke="#F7C800"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                  opacity="0.7"
                />

                {/* Forged Hook Block & Rigging Slings */}
                <g>
                  <rect x={tipX - 10} y={hookY - 14} width="20" height="22" fill="#F7C800" stroke="#030712" strokeWidth="1.5" />
                  <path
                    d={`M ${tipX} ${hookY + 8} V ${hookY + 14} C ${tipX} ${hookY + 20}, ${tipX + 9} ${hookY + 20}, ${tipX + 9} ${hookY + 14}`}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                  />
                  {/* Rigging Slings to Suspended Structural Load */}
                  <line x1={tipX} y1={hookY + 16} x2={tipX - 42} y2={loadY} stroke="#DCED31" strokeWidth="1.8" />
                  <line x1={tipX} y1={hookY + 16} x2={tipX + 42} y2={loadY} stroke="#DCED31" strokeWidth="1.8" />
                </g>

                {/* Suspended Industrial Component (3D Box Geometry) */}
                <g>
                  <polygon
                    points={`${tipX - 54},${loadY} ${tipX + 54},${loadY} ${tipX + 64},${loadY + 10} ${tipX - 44},${loadY + 10}`}
                    fill="#4C1D95"
                    stroke="#F7C800"
                    strokeWidth="1.2"
                  />
                  <rect
                    x={tipX - 54}
                    y={loadY}
                    width="108"
                    height="32"
                    fill="#1E1B4B"
                    stroke="#F7C800"
                    strokeWidth="1.5"
                  />
                  {/* Center of Gravity Target Marker */}
                  <circle cx={tipX} cy={loadY + 16} r="6" fill="none" stroke="#F7C800" strokeWidth="1.2" />
                  <line x1={tipX - 10} y1={loadY + 16} x2={tipX + 10} y2={loadY + 16} stroke="#F7C800" strokeWidth="1" />
                  <line x1={tipX} y1={loadY + 6} x2={tipX} y2={loadY + 26} stroke="#F7C800" strokeWidth="1" />
                </g>

                {/* Landing Zone Pad Marker on Ground */}
                <polygon
                  points={`${tipX - 60},416 ${tipX + 60},416 ${tipX + 70},428 ${tipX - 50},428`}
                  fill="rgba(247,200,0,0.12)"
                  stroke="#F7C800"
                  strokeWidth="1.5"
                  strokeDasharray="5 3"
                />

                {/* Interactive Hotspots (Electric Lime & Signal Yellow) */}
                {ENGINEERING_LAB_HOTSPOTS.map((spot) => {
                  const { x, y } = getHotspotCoords(spot.id);
                  const selected = spot.id === activeId;
                  return (
                    <g
                      key={spot.id}
                      transform={`translate(${x}, ${y})`}
                      onClick={() => setActiveId(spot.id)}
                      onMouseEnter={() => setActiveId(spot.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${spot.label}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveId(spot.id);
                        }
                      }}
                    >
                      <circle
                        r={selected ? 20 : 15}
                        fill={selected ? 'rgba(220,237,49,0.2)' : 'rgba(76,29,149,0.45)'}
                        stroke={selected ? '#DCED31' : '#F7C800'}
                        strokeWidth={selected ? 2 : 1.5}
                      />
                      <circle r="7" fill={selected ? '#DCED31' : '#030712'} stroke={selected ? '#030712' : '#DCED31'} strokeWidth="1.5" />
                      <text
                        x="0"
                        y="3"
                        textAnchor="middle"
                        fontSize="8"
                        fontFamily="IBM Plex Mono, monospace"
                        fontWeight="700"
                        fill={selected ? '#030712' : '#DCED31'}
                      >
                        {spot.shortCode}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Bottom Hotspot Selector Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 border-t border-white/10 bg-[#030712]/90">
              {ENGINEERING_LAB_HOTSPOTS.map((spot) => {
                const selected = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    className={`px-4 py-3 text-left border-r border-b border-white/10 transition-colors flex items-center gap-2.5 ${
                      selected
                        ? 'bg-[#4C1D95] text-white'
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        selected ? 'text-[#DCED31]' : 'text-[#F7C800]'
                      }`}
                    >
                      {spot.shortCode}
                    </span>
                    <span className="text-xs sm:text-sm font-medium truncate">{spot.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 4 Columns: Active Hotspot Engineering Dossier */}
          <div className="lg:col-span-4 bg-[#111526] border border-white/15 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                <span className="font-mono text-xs tracking-[0.14em] uppercase text-[#DCED31]">
                  Hotspot {activeHotspot.shortCode}
                </span>
                <span className="font-mono text-xs text-white/50">Lift Engineering Factor</span>
              </div>

              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-4">
                {activeHotspot.label}
              </h3>

              <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-8">
                {activeHotspot.summary}
              </p>

              <div className="space-y-4">
                <div className="font-mono text-xs tracking-[0.12em] uppercase text-[#F7C800]">
                  Planning Considerations
                </div>
                <ul className="space-y-3">
                  {activeHotspot.considerations.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-white/85 pb-3 border-b border-white/10 last:border-b-0"
                    >
                      <span className="font-mono text-xs text-[#DCED31] tabular-nums mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-8 mt-6 border-t border-white/10 space-y-3">
              <p className="text-xs text-white/60 leading-relaxed">
                Need help assessing your site layout, working radius, or rigging configuration?
              </p>
              <AppLink
                to="/quote"
                className="w-full inline-flex items-center justify-between bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-sm px-5 py-3.5 transition-colors"
              >
                <span>Submit Your Lift Parameters</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </AppLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
