import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Rocket,
  Satellite,
  Globe,
  Radio,
  Zap,
  ShieldCheck,
  Sliders,
  Sun,
  Moon,
  HelpCircle,
  Check,
  X,
  Search,
  Download,
  Sparkles,
  RefreshCw,
  Play,
  Pause,
  Layers,
  Activity,
  Compass,
  Gauge,
  ArrowUpRight,
  ChevronRight,
  Eye,
  AlertTriangle,
  Crosshair,
  Wifi,
  Cpu
} from 'lucide-react';

// ============================================================================
// 1. CONSTELLATION SHELLS, SATELLITE FLEET, GROUND STATIONS & LAUNCH MANIFEST
// ============================================================================
const STORAGE_KEY = 'aetherorbit_mission_control_v1';

const CONSTELLATION_SHELLS = [
  {
    id: 'leo-shell-1',
    code: 'LEO-S1',
    name: 'LEO Shell-1',
    shortLabel: 'LEO Shell-1 • 550 km Polar Optical Mesh',
    orbitType: 'LEO',
    baseAltitudeKm: 550.4,
    orbitalVelocityKms: 7.59,
    totalNodes: 48,
    linkUptimePct: 99.94,
    baseThroughputTbps: 1.84,
    medianLatencyMs: 21.4,
    inclinationsDeg: [-26, 28, 66]
  },
  {
    id: 'sso-4',
    code: 'SSO-04',
    name: 'SSO-4 Earth Imaging',
    shortLabel: 'SSO-4 • Sun-Synchronous Earth Imaging',
    orbitType: 'SSO',
    baseAltitudeKm: 612.8,
    orbitalVelocityKms: 7.55,
    totalNodes: 36,
    linkUptimePct: 99.91,
    baseThroughputTbps: 1.42,
    medianLatencyMs: 24.8,
    inclinationsDeg: [-74, 76, 82]
  },
  {
    id: 'meo-2',
    code: 'MEO-02',
    name: 'MEO-2 Maritime Relay',
    shortLabel: 'MEO-2 • High-Throughput Maritime Relay',
    orbitType: 'MEO',
    baseAltitudeKm: 8062.0,
    orbitalVelocityKms: 5.26,
    totalNodes: 24,
    linkUptimePct: 99.97,
    baseThroughputTbps: 2.36,
    medianLatencyMs: 46.2,
    inclinationsDeg: [-18, 22, 45]
  }
];

const GROUND_STATIONS = [
  {
    id: 'gs-boca',
    name: 'Boca Chica',
    region: 'Texas, USA',
    x: 288,
    y: 204,
    weatherStatus: 'Clear Sky',
    attenuationDb: 0.4,
    capacityGbps: 520,
    linkQualityPct: 99.8
  },
  {
    id: 'gs-svalbard',
    name: 'Svalbard Arctic',
    region: 'Spitsbergen, Norway',
    x: 365,
    y: 126,
    weatherStatus: 'Polar Aurora • Nominal',
    attenuationDb: 0.9,
    capacityGbps: 480,
    linkQualityPct: 99.5
  },
  {
    id: 'gs-bengaluru',
    name: 'Bengaluru ISRO-Link',
    region: 'Karnataka, India',
    x: 422,
    y: 222,
    weatherStatus: 'Light Monsoon Cirrus',
    attenuationDb: 1.3,
    capacityGbps: 460,
    linkQualityPct: 99.2
  },
  {
    id: 'gs-tokyo',
    name: 'Tokyo Pacific',
    region: 'Kanto, Japan',
    x: 454,
    y: 184,
    weatherStatus: 'Clear Sky',
    attenuationDb: 0.5,
    capacityGbps: 540,
    linkQualityPct: 99.7
  }
];

const INITIAL_SATELLITES = [
  {
    id: 'AO-SAT-01',
    name: 'AO-SAT-01 Vanguard',
    planeLabel: 'Plane A • Polar Optical',
    orbitIdx: 0,
    basePhase: 0.2,
    status: 'Nominal',
    altitudeKm: 550.4,
    solarOutputKw: 14.8,
    reactionWheelRpm: 3120,
    ionPropellantPct: 94,
    laserPeers: ['AO-SAT-02', 'AO-SAT-04'],
    missionNote: '4x 100Gbps Optical ISL Cross-Link Active'
  },
  {
    id: 'AO-SAT-02',
    name: 'AO-SAT-02 Horizon',
    planeLabel: 'Plane A • Polar Optical',
    orbitIdx: 0,
    basePhase: 1.85,
    status: 'Nominal',
    altitudeKm: 550.6,
    solarOutputKw: 15.1,
    reactionWheelRpm: 2980,
    ionPropellantPct: 91,
    laserPeers: ['AO-SAT-03', 'AO-SAT-05'],
    missionNote: 'Trans-Pacific Optical Trunk Routing'
  },
  {
    id: 'AO-SAT-03',
    name: 'AO-SAT-03 Zephyr',
    planeLabel: 'Plane A • Polar Optical',
    orbitIdx: 0,
    basePhase: 3.65,
    status: 'Orbit Raise',
    altitudeKm: 554.2,
    solarOutputKw: 14.4,
    reactionWheelRpm: 3410,
    ionPropellantPct: 86,
    laserPeers: ['AO-SAT-01', 'AO-SAT-06'],
    missionNote: 'Krypton Hall Thruster Station-Keeping'
  },
  {
    id: 'AO-SAT-04',
    name: 'AO-SAT-04 Helios',
    planeLabel: 'Plane B • Mid-Inclination',
    orbitIdx: 1,
    basePhase: 0.9,
    status: 'Nominal',
    altitudeKm: 550.2,
    solarOutputKw: 15.4,
    reactionWheelRpm: 3050,
    ionPropellantPct: 95,
    laserPeers: ['AO-SAT-05', 'AO-SAT-07'],
    missionNote: 'Direct-to-Cell Phased Array Beamforming'
  },
  {
    id: 'AO-SAT-05',
    name: 'AO-SAT-05 Astraea',
    planeLabel: 'Plane B • Mid-Inclination',
    orbitIdx: 1,
    basePhase: 2.75,
    status: 'Nominal',
    altitudeKm: 550.5,
    solarOutputKw: 14.9,
    reactionWheelRpm: 3190,
    ionPropellantPct: 89,
    laserPeers: ['AO-SAT-06', 'AO-SAT-08'],
    missionNote: 'Sub-22ms Maritime Corridor Optical Relay'
  },
  {
    id: 'AO-SAT-06',
    name: 'AO-SAT-06 Hyperion',
    planeLabel: 'Plane B • Mid-Inclination',
    orbitIdx: 1,
    basePhase: 4.55,
    status: 'Nominal',
    altitudeKm: 550.1,
    solarOutputKw: 15.2,
    reactionWheelRpm: 2890,
    ionPropellantPct: 92,
    laserPeers: ['AO-SAT-04', 'AO-SAT-07'],
    missionNote: 'Quantum-Safe AES-256-GCM Key Distribution'
  },
  {
    id: 'AO-SAT-07',
    name: 'AO-SAT-07 Borealis',
    planeLabel: 'Plane C • High-Inclination',
    orbitIdx: 2,
    basePhase: 1.3,
    status: 'Nominal',
    altitudeKm: 551.0,
    solarOutputKw: 14.6,
    reactionWheelRpm: 3260,
    ionPropellantPct: 90,
    laserPeers: ['AO-SAT-08', 'AO-SAT-01'],
    missionNote: 'Arctic Polar Gateway Optical Downlink'
  },
  {
    id: 'AO-SAT-08',
    name: 'AO-SAT-08 Meridian',
    planeLabel: 'Plane C • High-Inclination',
    orbitIdx: 2,
    basePhase: 4.1,
    status: 'Nominal',
    altitudeKm: 550.8,
    solarOutputKw: 15.0,
    reactionWheelRpm: 3110,
    ionPropellantPct: 93,
    laserPeers: ['AO-SAT-02', 'AO-SAT-04'],
    missionNote: 'Hyperscale Cloud Backhaul Inter-Link'
  }
];

const LAUNCH_MANIFEST_DATA = [
  {
    id: 'AO-FLT-17',
    missionName: 'StarMesh Polar Batch-17',
    customer: 'AetherOrbit Constellation Ops',
    orbitTarget: 'LEO 550 km',
    payloadMassKg: 16400,
    boosterId: 'B1078 • Flight #17',
    status: 'Flight Ready',
    launchWindow: 'Dec 22, 2026 • SLC-4E'
  },
  {
    id: 'AO-FLT-18',
    missionName: 'AquaSense Hyperspectral-4',
    customer: 'European Maritime Climate Agency',
    orbitTarget: 'SSO-4 Polar',
    payloadMassKg: 6850,
    boosterId: 'B1081 • Flight #12',
    status: 'Flight Ready',
    launchWindow: 'Jan 09, 2027 • LC-39A'
  },
  {
    id: 'AO-FLT-19',
    missionName: 'Indo-Pacific Quantum Relay',
    customer: 'Apex Sovereign Telecom Consortium',
    orbitTarget: 'MEO / GTO',
    payloadMassKg: 8200,
    boosterId: 'B1084 • Flight #9',
    status: 'Integrating',
    launchWindow: 'Jan 28, 2027 • Boca Chica Pad A'
  },
  {
    id: 'AO-FLT-20',
    missionName: 'Transporter-22 Rideshare',
    customer: '42x Commercial CubeSats & OTVs',
    orbitTarget: 'SSO-4 Polar',
    payloadMassKg: 11200,
    boosterId: 'B1078 • Flight #18',
    status: 'Integrating',
    launchWindow: 'Feb 16, 2027 • SLC-4E'
  },
  {
    id: 'AO-FLT-21',
    missionName: 'AetherLink Direct-to-Cell V3',
    customer: 'Global Carrier Alliance',
    orbitTarget: 'LEO 550 km',
    payloadMassKg: 17900,
    boosterId: 'B1089 • Flight #6',
    status: 'Scheduled',
    launchWindow: 'Mar 11, 2027 • LC-39A'
  }
];

// ============================================================================
// 2. ORBITAL PROJECTION & FORMATTING HELPERS
// ============================================================================
function computeSatelliteCoords(sat, shell, clockSeconds) {
  const cx = 365;
  const cy = 215;
  const orbitSpecs = [
    { rx: 280, ry: 88, speed: 0.24 },
    { rx: 292, ry: 94, speed: 0.21 },
    { rx: 245, ry: 98, speed: 0.27 }
  ];

  const spec = orbitSpecs[sat.orbitIdx % orbitSpecs.length];
  const incDeg = shell.inclinationsDeg[sat.orbitIdx % shell.inclinationsDeg.length];
  const incRad = (incDeg * Math.PI) / 180;

  const maneuverBoost = sat.status === 'Debris Avoidance' ? 0.45 : sat.status === 'Orbit Raise' ? 0.22 : 0;
  const theta = sat.basePhase + clockSeconds * spec.speed + maneuverBoost;

  const lx = spec.rx * Math.cos(theta);
  const ly = spec.ry * Math.sin(theta);

  const x = cx + lx * Math.cos(incRad) - ly * Math.sin(incRad);
  const y = cy + lx * Math.sin(incRad) + ly * Math.cos(incRad);
  const zDepth = Math.sin(theta); // > 0 in front of globe, < 0 behind globe

  const distFromCenter = Math.hypot(x - cx, y - cy);
  const isOccluded = distFromCenter < 104 && zDepth < 0;

  return { x, y, zDepth, isOccluded };
}

// ============================================================================
// 3. INTERACTIVE SVG ORBITAL GLOBE & SATELLITE CONSTELLATION VISUALIZER
// ============================================================================
function OrbitalConstellationSVG({
  shell,
  satellites,
  selectedSatId,
  onSelectSat,
  isOrbitMoving,
  overlayMode, // 'laser' | 'radiation'
  debrisAlertActive,
  isDaylightUI
}) {
  const [orbitClock, setOrbitClock] = useState(0);

  useEffect(() => {
    if (!isOrbitMoving) return;
    let rafId;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setOrbitClock((c) => c + dt * (debrisAlertActive ? 1.45 : 1.0));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isOrbitMoving, debrisAlertActive]);

  const cx = 365;
  const cy = 215;
  const globeR = 108;

  const satPositions = useMemo(() => {
    const map = {};
    satellites.forEach((sat) => {
      map[sat.id] = computeSatelliteCoords(sat, shell, orbitClock);
    });
    return map;
  }, [satellites, shell, orbitClock]);

  // Dynamic Ground-Station Optical Laser Handoff to nearest visible satellite
  const groundDownlinks = useMemo(() => {
    return GROUND_STATIONS.map((gs) => {
      let bestSat = satellites[0];
      let bestDist = Infinity;
      satellites.forEach((sat) => {
        const pos = satPositions[sat.id];
        if (!pos) return;
        const d = Math.hypot(pos.x - gs.x, pos.y - gs.y) + (pos.isOccluded ? 180 : 0);
        if (d < bestDist) {
          bestDist = d;
          bestSat = sat;
        }
      });
      return {
        gs,
        targetSat: bestSat,
        targetPos: satPositions[bestSat.id]
      };
    });
  }, [satellites, satPositions]);

  const orbitRings = [
    { rx: 280, ry: 88, inc: shell.inclinationsDeg[0], color: '#38BDF8' },
    { rx: 292, ry: 94, inc: shell.inclinationsDeg[1], color: '#818CF8' },
    { rx: 245, ry: 98, inc: shell.inclinationsDeg[2], color: '#38BDF8' }
  ];

  const showLaser = overlayMode === 'laser';
  const showRadiation = overlayMode === 'radiation';

  return (
    <div
      className={`relative w-full rounded-2xl overflow-hidden border transition-colors ${
        isDaylightUI
          ? 'border-slate-300 bg-[#05070D] shadow-lg'
          : 'border-slate-800 bg-[#05070D] shadow-2xl'
      }`}
    >
      <svg
        viewBox="0 0 820 430"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`${shell.name} Interactive Orbital Constellation Map`}
      >
        <defs>
          <pattern id="deepSpaceGrid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="rgba(56, 189, 248, 0.08)"
              strokeWidth="0.7"
            />
          </pattern>

          <radialGradient id="earthAtmosphere" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="55%" stopColor="#0F172A" />
            <stop offset="92%" stopColor="#082F49" />
            <stop offset="100%" stopColor="#38BDF8" />
          </radialGradient>

          <radialGradient id="atmosphereHalo" cx="50%" cy="50%" r="50%">
            <stop offset="72%" stopColor="rgba(56, 189, 248, 0.25)" />
            <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
          </radialGradient>

          <radialGradient id="radiationBeltGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(245, 158, 11, 0.05)" />
            <stop offset="58%" stopColor="rgba(245, 158, 11, 0.34)" />
            <stop offset="82%" stopColor="rgba(239, 68, 68, 0.22)" />
            <stop offset="100%" stopColor="rgba(239, 68, 68, 0)" />
          </radialGradient>
        </defs>

        {/* 1. DEEP SPACE BACKDROP & TELEMETRY RETICLE GRID */}
        <rect x="0" y="0" width="820" height="430" fill="#05070D" />
        <rect x="0" y="0" width="820" height="430" fill="url(#deepSpaceGrid)" />

        {/* Subtle Starfield Nodes */}
        {[
          [64, 58], [132, 370], [742, 66], [768, 355], [190, 82],
          [620, 48], [678, 290], [92, 245], [530, 385], [240, 392]
        ].map(([sx, sy], i) => (
          <circle key={i} cx={sx} cy={sy} r="1.2" fill="#94A3B8" opacity="0.55" />
        ))}

        {/* 2. THERMAL & VAN ALLEN RADIATION BELT OVERLAY (WHEN ENABLED) */}
        {showRadiation && (
          <g pointerEvents="none">
            <ellipse
              cx={cx}
              cy={cy}
              rx="235"
              ry="135"
              transform={`rotate(-18 ${cx} ${cy})`}
              fill="url(#radiationBeltGrad)"
            />
            <ellipse
              cx={cx}
              cy={cy}
              rx="235"
              ry="135"
              transform={`rotate(-18 ${cx} ${cy})`}
              fill="none"
              stroke="#F59E0B"
              strokeWidth="1"
              strokeDasharray="6 4"
            />
            <rect
              x="530"
              y="66"
              width="255"
              height="44"
              rx="8"
              fill="rgba(15, 23, 42, 0.92)"
              stroke="#F59E0B"
              strokeWidth="1"
            />
            <text x="544" y="84" fontSize="9.5" fontFamily="monospace" fontWeight="bold" fill="#FBBF24">
              SOLAR FLUX &amp; RADIATION BELT ACTIVE
            </text>
            <text x="544" y="99" fontSize="8.5" fontFamily="monospace" fill="#CBD5E1">
              Kp-Index: 4.2 • Rad-Hard TMR Shielding: 100%
            </text>
          </g>
        )}

        {/* 3. INCLINED ELLIPTICAL ORBITAL TRAJECTORY TRACKS */}
        {orbitRings.map((ring, idx) => (
          <ellipse
            key={idx}
            cx={cx}
            cy={cy}
            rx={ring.rx}
            ry={ring.ry}
            transform={`rotate(${ring.inc} ${cx} ${cy})`}
            fill="none"
            stroke={ring.color}
            strokeWidth="1.15"
            strokeDasharray="5 4"
            opacity="0.45"
          />
        ))}

        {/* 4. EARTH GLOBE WIREFRAME & ATMOSPHERE */}
        <circle cx={cx} cy={cy} r={globeR + 18} fill="url(#atmosphereHalo)" />
        <circle
          cx={cx}
          cy={cy}
          r={globeR}
          fill="url(#earthAtmosphere)"
          stroke="#38BDF8"
          strokeWidth="1.5"
        />

        {/* Latitude & Longitude Graticule Arcs */}
        <ellipse
          cx={cx}
          cy={cy}
          rx={globeR}
          ry="34"
          fill="none"
          stroke="rgba(56, 189, 248, 0.25)"
          strokeWidth="0.9"
        />
        <ellipse
          cx={cx}
          cy={cy}
          rx={globeR * 0.88}
          ry="68"
          fill="none"
          stroke="rgba(56, 189, 248, 0.18)"
          strokeWidth="0.8"
        />
        <ellipse
          cx={cx}
          cy={cy}
          rx="42"
          ry={globeR}
          fill="none"
          stroke="rgba(56, 189, 248, 0.25)"
          strokeWidth="0.9"
        />
        <ellipse
          cx={cx}
          cy={cy}
          rx="82"
          ry={globeR}
          fill="none"
          stroke="rgba(56, 189, 248, 0.18)"
          strokeWidth="0.8"
        />

        {/* Stylized Continental Outlines inside Globe */}
        <path
          d="M 285 182 Q 302 168 318 185 T 312 225 Q 298 238 288 214 Z"
          fill="rgba(16, 185, 129, 0.18)"
          stroke="rgba(56, 189, 248, 0.35)"
          strokeWidth="0.8"
        />
        <path
          d="M 358 145 Q 388 138 415 162 T 445 205 Q 422 232 396 218 T 365 182 Z"
          fill="rgba(16, 185, 129, 0.18)"
          stroke="rgba(56, 189, 248, 0.35)"
          strokeWidth="0.8"
        />

        {/* 5. INTER-SATELLITE OPTICAL LASER LINKS (WHEN LASER MESH ACTIVE) */}
        {showLaser &&
          satellites.map((sat) => {
            const p1 = satPositions[sat.id];
            if (!p1) return null;
            return sat.laserPeers.map((peerId) => {
              if (sat.id > peerId) return null; // avoid duplicate lines
              const p2 = satPositions[peerId];
              if (!p2) return null;
              return (
                <line
                  key={`${sat.id}-${peerId}`}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke="#10B981"
                  strokeWidth="1.25"
                  opacity="0.62"
                />
              );
            });
          })}

        {/* 6. GROUND STATION OPTICAL DOWNLINK BEAMS & NODES */}
        {groundDownlinks.map(({ gs, targetPos }) => (
          <g key={gs.id}>
            {showLaser && targetPos && (
              <line
                x1={gs.x}
                y1={gs.y}
                x2={targetPos.x}
                y2={targetPos.y}
                stroke="#34D399"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                opacity="0.9"
              />
            )}

            {/* Ground Station Beacon */}
            <circle cx={gs.x} cy={gs.y} r="4.5" fill="#F59E0B" stroke="#05070D" strokeWidth="1.5" />
            <rect
              x={gs.x - 42}
              y={gs.y + 7}
              width="84"
              height="13"
              rx="3"
              fill="rgba(5, 7, 13, 0.88)"
              stroke="rgba(245, 158, 11, 0.55)"
              strokeWidth="0.75"
            />
            <text
              x={gs.x}
              y={gs.y + 16}
              textAnchor="middle"
              fontSize="7.5"
              fontFamily="monospace"
              fontWeight="bold"
              fill="#FBBF24"
            >
              {gs.name}
            </text>
          </g>
        ))}

        {/* 7. AUTONOMOUS SATELLITE NODES (AO-SAT-01 TO AO-SAT-08) */}
        {satellites.map((sat) => {
          const pos = satPositions[sat.id];
          if (!pos) return null;
          const isSelected = sat.id === selectedSatId;
          const nodeColor =
            sat.status === 'Debris Avoidance'
              ? '#F59E0B'
              : sat.status === 'Orbit Raise'
              ? '#818CF8'
              : '#38BDF8';

          return (
            <g
              key={sat.id}
              onClick={() => onSelectSat(sat.id)}
              className="cursor-pointer"
              opacity={pos.isOccluded ? 0.52 : 1}
            >
              {/* Selection Halo */}
              {isSelected && (
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r="16"
                  fill="rgba(56, 189, 248, 0.16)"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                />
              )}

              {/* Satellite Solar Wing Silhouette */}
              <rect
                x={pos.x - 13}
                y={pos.y - 2.5}
                width="26"
                height="5"
                rx="1.5"
                fill={nodeColor}
                opacity="0.85"
              />
              {/* Satellite Bus Core */}
              <circle
                cx={pos.x}
                cy={pos.y}
                r="5.5"
                fill="#0B0F1A"
                stroke={nodeColor}
                strokeWidth="2"
              />

              {/* Callsign Label Pill */}
              <rect
                x={pos.x - 27}
                y={pos.y - 20}
                width="54"
                height="12"
                rx="3"
                fill="#090D16"
                stroke={isSelected ? '#FFFFFF' : nodeColor}
                strokeWidth="0.85"
              />
              <text
                x={pos.x}
                y={pos.y - 11.5}
                textAnchor="middle"
                fontSize="7.5"
                fontFamily="monospace"
                fontWeight="bold"
                fill="#F8FAFC"
              >
                {sat.id}
              </text>
            </g>
          );
        })}

        {/* 8. TOP HUD TELEMETRY BANNERS */}
        <g fontFamily="monospace" fontSize="10">
          <text x="22" y="24" fill="#38BDF8" fontWeight="bold">
            AETHERORBIT CONSTELLATION MESH • {shell.shortLabel.toUpperCase()}
          </text>
          <text
            x="798"
            y="24"
            textAnchor="end"
            fill={debrisAlertActive ? '#F59E0B' : '#10B981'}
            fontWeight="bold"
          >
            {debrisAlertActive
              ? '⚠ COLLISION AVOIDANCE BURN ACTIVE'
              : '● 100GBPS LASER ISL MESH LOCKED'}
          </text>
        </g>

        {/* Bottom-Right Ground Station Legend Box */}
        <g fontFamily="monospace" fontSize="8.5">
          <rect
            x="622"
            y="314"
            width="178"
            height="96"
            rx="8"
            fill="rgba(11, 15, 26, 0.9)"
            stroke="#1E293B"
            strokeWidth="1"
          />
          <text x="634" y="331" fill="#38BDF8" fontWeight="bold">
            OPTICAL GROUND GATEWAYS
          </text>
          {GROUND_STATIONS.map((gs, i) => (
            <text key={gs.id} x="634" y={348 + i * 15} fill="#CBD5E1">
              ● {gs.name} ({gs.capacityGbps}G)
            </text>
          ))}
        </g>
      </svg>

      {/* Bottom Interactive Status Strip */}
      <div className="px-4 py-2.5 bg-[#090D17] border-t border-slate-800/90 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" />
            <span>Nominal Orbit ({satellites.filter((s) => s.status === 'Nominal').length})</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 inline-block" />
            <span>Orbit Raise Burn ({satellites.filter((s) => s.status === 'Orbit Raise').length})</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
            <span>
              Debris Avoidance ({satellites.filter((s) => s.status === 'Debris Avoidance').length})
            </span>
          </span>
        </div>

        <span className="text-[11px] font-mono text-emerald-400">
          Click any satellite node to inspect attitude &amp; thruster telemetry
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// 4. ASCENT & PROPULSIVE LANDING TRAJECTORY SVG CURVE COMPONENT
// ============================================================================
function BoosterTrajectorySVG({
  trajectoryPoints,
  landingSuccessPct,
  isDaylightUI
}) {
  const W = 760;
  const H = 300;
  const padL = 62;
  const padR = 58;
  const padT = 30;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const maxAlt = Math.max(220, ...trajectoryPoints.map((p) => p.altitudeKm));
  const maxVel = Math.max(8.5, ...trajectoryPoints.map((p) => p.velocityKms));

  const getX = (tSec) => padL + (tSec / 525) * plotW;
  const getAltY = (alt) => padT + ((maxAlt - alt) / maxAlt) * plotH;
  const getVelY = (vel) => padT + ((maxVel - vel) / maxVel) * plotH;

  const altPath = trajectoryPoints
    .map((p) => `${getX(p.tSec).toFixed(1)},${getAltY(p.altitudeKm).toFixed(1)}`)
    .join(' ');

  const velPath = trajectoryPoints
    .map((p) => `${getX(p.tSec).toFixed(1)},${getVelY(p.velocityKms).toFixed(1)}`)
    .join(' ');

  const eventMarkers = trajectoryPoints.filter((p) => p.eventLabel);

  return (
    <div
      className={`w-full rounded-2xl border p-4 ${
        isDaylightUI ? 'bg-white border-slate-200' : 'bg-[#080B14] border-slate-800'
      }`}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Ascent and Propulsive Landing Trajectory Curve"
      >
        {/* Horizontal Grid Lines & Dual Axis Labels */}
        {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
          const y = padT + t * plotH;
          const altVal = Math.round(maxAlt * (1 - t));
          const velVal = (maxVel * (1 - t)).toFixed(1);
          return (
            <g key={idx}>
              <line
                x1={padL}
                y1={y}
                x2={W - padR}
                y2={y}
                stroke={isDaylightUI ? '#E2E8F0' : '#1E293B'}
                strokeWidth="1"
              />
              <text
                x={padL - 8}
                y={y + 3.5}
                textAnchor="end"
                fontSize="9.5"
                fontFamily="monospace"
                fill="#818CF8"
              >
                {altVal} km
              </text>
              <text
                x={W - padR + 8}
                y={y + 3.5}
                textAnchor="start"
                fontSize="9.5"
                fontFamily="monospace"
                fill="#10B981"
              >
                {velVal} km/s
              </text>
            </g>
          );
        })}

        {/* Velocity Curve (Dashed Emerald) */}
        <polyline
          fill="none"
          stroke="#10B981"
          strokeWidth="2.3"
          strokeDasharray="5 3"
          points={velPath}
        />

        {/* Altitude Curve (Solid Indigo/Cyan) */}
        <polyline
          fill="none"
          stroke="#818CF8"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={altPath}
        />

        {/* Mission Milestone Markers: Max-Q, MECO, Entry Burn, Autonomous Droneship Touchdown */}
        {eventMarkers.map((ev, i) => {
          const mx = getX(ev.tSec);
          const my = getAltY(ev.altitudeKm);
          const isTouchdown = ev.eventLabel.includes('Touchdown');
          const badgeW = isTouchdown ? 148 : 84;
          const badgeX = Math.min(W - padR - badgeW, Math.max(padL, mx - badgeW / 2));
          const badgeY = Math.max(4, my - 26);

          return (
            <g key={i}>
              <line
                x1={mx}
                y1={my}
                x2={mx}
                y2={H - padB}
                stroke={isTouchdown ? '#10B981' : '#38BDF8'}
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle
                cx={mx}
                cy={my}
                r="4.5"
                fill={isTouchdown ? '#10B981' : '#38BDF8'}
                stroke={isDaylightUI ? '#FFFFFF' : '#05070D'}
                strokeWidth="1.5"
              />
              <rect
                x={badgeX}
                y={badgeY}
                width={badgeW}
                height="17"
                rx="4"
                fill={isTouchdown ? '#059669' : '#1E293B'}
                stroke={isTouchdown ? '#34D399' : '#38BDF8'}
                strokeWidth="0.8"
              />
              <text
                x={badgeX + badgeW / 2}
                y={badgeY + 11.5}
                textAnchor="middle"
                fontSize="8"
                fontFamily="monospace"
                fontWeight="bold"
                fill="#FFFFFF"
              >
                {ev.eventLabel}
              </text>
            </g>
          );
        })}

        {/* Time Axis Labels (T+00:00 to T+08:45) */}
        {[
          { t: 0, label: 'T+00:00' },
          { t: 135, label: 'T+02:15' },
          { t: 270, label: 'T+04:30' },
          { t: 405, label: 'T+06:45' },
          { t: 525, label: 'T+08:45' }
        ].map((tick) => (
          <text
            key={tick.t}
            x={getX(tick.t)}
            y={H - 14}
            textAnchor="middle"
            fontSize="9.5"
            fontFamily="monospace"
            fill={isDaylightUI ? '#475569' : '#94A3B8'}
          >
            {tick.label}
          </text>
        ))}
      </svg>

      {/* Chart Legend Strip */}
      <div className="mt-2 pt-2 border-t border-slate-800/30 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-semibold text-indigo-400">
            <span className="w-3 h-0.5 bg-indigo-400 inline-block" />
            <span>Booster Altitude (km)</span>
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-emerald-500">
            <span className="w-3 h-0.5 bg-emerald-500 inline-block" />
            <span>Velocity Profile (km/s)</span>
          </span>
        </div>

        <span className="font-mono text-[11px] text-sky-400">
          Autonomous Recovery Confidence: {landingSuccessPct}%
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// 5. MAIN APPLICATION COMPONENT: AETHERORBIT MISSION CONTROL OS
// ============================================================================
export default function App() {
  const initialStored = useMemo(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          themeMode: parsed.themeMode === 'daylight' ? 'daylight' : 'dark',
          selectedShellId: CONSTELLATION_SHELLS.some((s) => s.id === parsed.selectedShellId)
            ? parsed.selectedShellId
            : 'leo-shell-1',
          satellites:
            Array.isArray(parsed.satellites) && parsed.satellites.length === INITIAL_SATELLITES.length
              ? parsed.satellites
              : INITIAL_SATELLITES,
          payloadMassKg:
            typeof parsed.payloadMassKg === 'number' ? parsed.payloadMassKg : 14200,
          ascentThrottlePct:
            typeof parsed.ascentThrottlePct === 'number' ? parsed.ascentThrottlePct : 92,
          landingReservePct:
            typeof parsed.landingReservePct === 'number' ? parsed.landingReservePct : 11,
          upperStageIsp:
            typeof parsed.upperStageIsp === 'number' ? parsed.upperStageIsp : 348
        };
      }
    } catch {
      // Fallback cleanly
    }
    return {
      themeMode: 'dark',
      selectedShellId: 'leo-shell-1',
      satellites: INITIAL_SATELLITES,
      payloadMassKg: 14200,
      ascentThrottlePct: 92,
      landingReservePct: 11,
      upperStageIsp: 348
    };
  }, []);

  // Top Mission Control Header & Navigation State
  const [activeTab, setActiveTab] = useState('constellation'); // 'constellation' | 'booster' | 'downlink' | 'manifest'
  const [themeMode, setThemeMode] = useState(initialStored.themeMode);
  const [selectedShellId, setSelectedShellId] = useState(initialStored.selectedShellId);
  const [debrisAlertActive, setDebrisAlertActive] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [toastBanner, setToastBanner] = useState('');

  // Module 1: LEO Satellite Constellation & Earth Telemetry Visualizer
  const [satellites, setSatellites] = useState(initialStored.satellites);
  const [selectedSatId, setSelectedSatId] = useState('AO-SAT-01');
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [isOrbitMoving, setIsOrbitMoving] = useState(true);
  const [overlayMode, setOverlayMode] = useState('laser'); // 'laser' | 'radiation'

  // Module 2: Reusable Booster Landing & Ascent Telemetry Simulator
  const [payloadMassKg, setPayloadMassKg] = useState(initialStored.payloadMassKg);
  const [ascentThrottlePct, setAscentThrottlePct] = useState(initialStored.ascentThrottlePct);
  const [landingReservePct, setLandingReservePct] = useState(initialStored.landingReservePct);
  const [upperStageIsp, setUpperStageIsp] = useState(initialStored.upperStageIsp);

  // Module 3: Optical Laser Downlink & Ground Station Bandwidth Router
  const [maritimeSharePct, setMaritimeSharePct] = useState(38);
  const [earthObsSharePct, setEarthObsSharePct] = useState(28);
  const [cloudBackhaulSharePct, setCloudBackhaulSharePct] = useState(34);
  const [adaptiveWeatherReroute, setAdaptiveWeatherReroute] = useState(true);

  // Module 4: Commercial Payload Launch Manifest & Reservation Ledger
  const [manifestSearch, setManifestSearch] = useState('');
  const [manifestStatusFilter, setManifestStatusFilter] = useState('All');
  const [manifestOrbitFilter, setManifestOrbitFilter] = useState('All Orbits');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    organization: '',
    contactEmail: '',
    targetOrbit: 'LEO 550 km Polar Optical',
    payloadMass: '4,500 kg • Dedicated ESPA Ring'
  });
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  // Persist user configuration to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          themeMode,
          selectedShellId,
          satellites,
          payloadMassKg,
          ascentThrottlePct,
          landingReservePct,
          upperStageIsp
        })
      );
    } catch {
      // Ignore storage quota warnings
    }
  }, [
    themeMode,
    selectedShellId,
    satellites,
    payloadMassKg,
    ascentThrottlePct,
    landingReservePct,
    upperStageIsp
  ]);

  // Clear toast notification automatically
  useEffect(() => {
    if (!toastBanner) return;
    const t = setTimeout(() => setToastBanner(''), 3400);
    return () => clearTimeout(t);
  }, [toastBanner]);

  const isDaylightUI = themeMode === 'daylight';

  const currentShell = useMemo(
    () => CONSTELLATION_SHELLS.find((s) => s.id === selectedShellId) || CONSTELLATION_SHELLS[0],
    [selectedShellId]
  );

  const selectedSat = useMemo(
    () => satellites.find((s) => s.id === selectedSatId) || satellites[0],
    [satellites, selectedSatId]
  );

  // ==========================================================================
  // LIVE ORBITAL TELEMETRY & BOOSTER REUSABILITY CALCULATIONS
  // ==========================================================================
  const liveTelemetry = useMemo(() => {
    const raiseCount = satellites.filter((s) => s.status === 'Orbit Raise').length;
    const debrisCount = satellites.filter((s) => s.status === 'Debris Avoidance').length;

    const avgDeltaAlt =
      satellites.reduce((acc, s) => acc + (s.altitudeKm - 550.4), 0) / satellites.length;
    const liveAltitudeKm = Number((currentShell.baseAltitudeKm + avgDeltaAlt).toFixed(1));

    const rerouteBoost = adaptiveWeatherReroute ? 1.06 : 0.94;
    const debrisFactor = debrisAlertActive ? 0.96 : 1.0;
    const globalThroughputTbps = Number(
      (currentShell.baseThroughputTbps * rerouteBoost * debrisFactor + raiseCount * 0.02).toFixed(2)
    );

    const medianLatencyMs = Number(
      (
        currentShell.medianLatencyMs *
        (adaptiveWeatherReroute ? 0.95 : 1.08) *
        (debrisAlertActive ? 1.04 : 1.0)
      ).toFixed(1)
    );

    // Booster reusability & recovery telemetry
    const recoveryMarginPct = Math.max(
      62,
      Math.min(
        99.6,
        Number(
          (
            84 +
            landingReservePct * 1.15 -
            (payloadMassKg - 10000) * 0.0008 +
            (upperStageIsp - 340) * 0.25
          ).toFixed(1)
        )
      )
    );

    const boosterSavingsMillions = Number(
      (
        34.0 +
        (landingReservePct >= 9 ? 7.5 : 2.5) +
        (upperStageIsp - 330) * 0.14 -
        Math.max(0, payloadMassKg - 15000) * 0.0006
      ).toFixed(1)
    );

    return {
      totalNodes: currentShell.totalNodes,
      linkUptimePct: currentShell.linkUptimePct,
      globalThroughputTbps,
      medianLatencyMs,
      liveAltitudeKm,
      orbitalVelocityKms: currentShell.orbitalVelocityKms,
      recoveryMarginPct,
      boosterSavingsMillions,
      debrisCount
    };
  }, [
    satellites,
    currentShell,
    adaptiveWeatherReroute,
    debrisAlertActive,
    landingReservePct,
    payloadMassKg,
    upperStageIsp
  ]);

  // Module 2: Ascent & Propulsive Landing Trajectory Curve Points (T+00:00 to T+08:45)
  const boosterTrajectory = useMemo(() => {
    const throttleScale = 0.84 + (ascentThrottlePct / 100) * 0.22;
    const massScale = 1.12 - (payloadMassKg / 18500) * 0.22;
    const ispScale = 0.92 + ((upperStageIsp - 330) / 35) * 0.14;
    const apogeeKm = Math.round(145 * throttleScale * massScale * ispScale);
    const maxVelKms = Number((6.4 * throttleScale * massScale * ispScale).toFixed(2));

    const points = [
      { tSec: 0, altitudeKm: 0, velocityKms: 0.0, eventLabel: '' },
      { tSec: 72, altitudeKm: Math.round(apogeeKm * 0.14), velocityKms: Number((maxVelKms * 0.24).toFixed(2)), eventLabel: 'Max-Q' },
      { tSec: 155, altitudeKm: Math.round(apogeeKm * 0.56), velocityKms: Number((maxVelKms * 0.82).toFixed(2)), eventLabel: 'MECO' },
      { tSec: 255, altitudeKm: apogeeKm, velocityKms: maxVelKms, eventLabel: '' },
      { tSec: 365, altitudeKm: Math.round(apogeeKm * 0.52), velocityKms: Number((maxVelKms * 0.55).toFixed(2)), eventLabel: 'Entry Burn' },
      { tSec: 455, altitudeKm: Math.round(apogeeKm * 0.12), velocityKms: Number((maxVelKms * 0.16).toFixed(2)), eventLabel: '' },
      { tSec: 525, altitudeKm: 0, velocityKms: 0.0, eventLabel: 'Autonomous Droneship Touchdown' }
    ];

    return {
      points,
      apogeeKm,
      maxVelKms
    };
  }, [ascentThrottlePct, payloadMassKg, upperStageIsp]);

  // Module 4: Filtered Launch Manifest
  const filteredManifest = useMemo(() => {
    return LAUNCH_MANIFEST_DATA.filter((item) => {
      const matchesStatus =
        manifestStatusFilter === 'All' || item.status === manifestStatusFilter;
      const matchesOrbit =
        manifestOrbitFilter === 'All Orbits' || item.orbitTarget === manifestOrbitFilter;
      const q = manifestSearch.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.missionName.toLowerCase().includes(q) ||
        item.customer.toLowerCase().includes(q) ||
        item.boosterId.toLowerCase().includes(q);
      return matchesStatus && matchesOrbit && matchesQuery;
    });
  }, [manifestStatusFilter, manifestOrbitFilter, manifestSearch]);

  // ==========================================================================
  // INTERACTION HANDLERS
  // ==========================================================================
  const handleSelectSatellite = (satId) => {
    setSelectedSatId(satId);
    setIsInspectorOpen(true);
  };

  const handleOrbitRaiseBurn = (satId) => {
    setSatellites((prev) =>
      prev.map((s) =>
        s.id === satId
          ? {
              ...s,
              status: 'Orbit Raise',
              altitudeKm: Number((s.altitudeKm + 3.4).toFixed(1)),
              ionPropellantPct: Math.max(40, s.ionPropellantPct - 2),
              reactionWheelRpm: s.reactionWheelRpm + 180,
              missionNote: 'Prograde Krypton Hall-Thruster Orbit Raise Burn Executed'
            }
          : s
      )
    );
    setToastBanner(`${satId} executed +3.4 km prograde orbit-raise burn`);
  };

  const handleDebrisManeuverForSat = (satId) => {
    setSatellites((prev) =>
      prev.map((s) =>
        s.id === satId
          ? {
              ...s,
              status: 'Debris Avoidance',
              altitudeKm: Number((s.altitudeKm + 1.8).toFixed(1)),
              ionPropellantPct: Math.max(40, s.ionPropellantPct - 1),
              reactionWheelRpm: s.reactionWheelRpm + 340,
              missionNote: 'Autonomous Conjunction Avoidance Delta-V Executed'
            }
          : s
      )
    );
    setToastBanner(`${satId} completed autonomous debris avoidance maneuver`);
  };

  const handleSimulateDebrisAvoidance = () => {
    const nextState = !debrisAlertActive;
    setDebrisAlertActive(nextState);
    if (nextState) {
      setSatellites((prev) =>
        prev.map((s, idx) =>
          idx < 2
            ? {
                ...s,
                status: 'Debris Avoidance',
                altitudeKm: Number((s.altitudeKm + 2.1).toFixed(1)),
                missionNote: 'Conjunction Screening Alert • Automated Delta-V Burn'
              }
            : s
        )
      );
      setToastBanner('Debris Conjunction Alert: 2 satellites executed collision-avoidance burns');
    } else {
      setSatellites((prev) =>
        prev.map((s) =>
          s.status === 'Debris Avoidance'
            ? {
                ...s,
                status: 'Nominal',
                missionNote: '4x 100Gbps Optical ISL Cross-Link Active'
              }
            : s
        )
      );
      setToastBanner('Conjunction corridor cleared • Constellation resumed nominal phasing');
    }
  };

  const applyBoosterProfile = (profile) => {
    if (profile === 'leo') {
      setPayloadMassKg(17200);
      setAscentThrottlePct(95);
      setLandingReservePct(9);
      setUpperStageIsp(350);
    } else if (profile === 'gto') {
      setPayloadMassKg(7800);
      setAscentThrottlePct(100);
      setLandingReservePct(7);
      setUpperStageIsp(362);
    } else if (profile === 'rtls') {
      setPayloadMassKg(11400);
      setAscentThrottlePct(86);
      setLandingReservePct(16);
      setUpperStageIsp(346);
    }
  };

  const handleExportManifestCsv = () => {
    const rows = [
      ['AETHERORBIT — CONSTELLATION & COMMERCIAL LAUNCH MANIFEST'],
      ['Active Constellation Shell', currentShell.shortLabel],
      ['Global Optical Throughput', `${liveTelemetry.globalThroughputTbps} Tbps`],
      ['Booster Reusability Savings', `$${liveTelemetry.boosterSavingsMillions}M Saved`],
      [],
      ['Flight ID', 'Mission Name', 'Customer', 'Target Orbit', 'Payload Mass (kg)', 'Booster Stage', 'Status', 'Launch Window'],
      ...LAUNCH_MANIFEST_DATA.map((m) => [
        m.id,
        `"${m.missionName.replace(/"/g, '""')}"`,
        `"${m.customer.replace(/"/g, '""')}"`,
        m.orbitTarget,
        m.payloadMassKg,
        `"${m.boosterId}"`,
        m.status,
        `"${m.launchWindow}"`
      ])
    ];

    const csvString = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `AetherOrbit-${currentShell.code}-Launch-Manifest.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setToastBanner('Launch Manifest (.CSV) exported');
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setBookingSubmitted(true);
    setToastBanner(`Payload integration slot reserved for ${bookingForm.organization}`);
  };

  // Theme Class Helpers
  const pageBg = isDaylightUI ? 'bg-[#F8FAFC] text-slate-900' : 'bg-[#05070D] text-slate-100';
  const headerBg = isDaylightUI
    ? 'bg-white/95 border-slate-200'
    : 'bg-[#05070D]/90 border-slate-800/90';
  const cardBg = isDaylightUI
    ? 'bg-white border-slate-200 shadow-sm'
    : 'bg-[#0B0F1A] border-slate-800/90 shadow-xl';
  const subPanelBg = isDaylightUI
    ? 'bg-slate-50 border-slate-200'
    : 'bg-[#080B14] border-slate-800/80';
  const mutedText = isDaylightUI ? 'text-slate-500' : 'text-slate-400';

  const totalAllocationSum = maritimeSharePct + earthObsSharePct + cloudBackhaulSharePct;

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 overflow-x-hidden flex flex-col ${pageBg}`}
    >
      {/* Toast Notification Banner */}
      {toastBanner && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-sky-600 text-white text-xs sm:text-sm font-semibold shadow-2xl flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{toastBanner}</span>
        </div>
      )}

      {/* ====================================================================
          TOP MISSION CONTROL HEADER BAR
         ==================================================================== */}
      <header className={`sticky top-0 z-30 w-full border-b backdrop-blur-xl ${headerBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand Crest + Constellation Shell Selector */}
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <div className="flex items-center gap-2.5 shrink-0">
              <div
                className={`w-9 h-9 rounded-xl border flex items-center justify-center ${
                  isDaylightUI
                    ? 'bg-sky-50 border-sky-300 text-sky-600'
                    : 'bg-sky-500/15 border-sky-500/40 text-sky-400'
                }`}
              >
                <Satellite className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-sm sm:text-base tracking-tight block leading-none">
                  AetherOrbit
                </span>
                <span
                  className={`text-[10px] uppercase tracking-[0.2em] font-semibold ${mutedText}`}
                >
                  Constellation &amp; Launch OS
                </span>
              </div>
            </div>

            <select
              aria-label="Select Constellation Shell"
              value={selectedShellId}
              onChange={(e) => setSelectedShellId(e.target.value)}
              className={`pl-3 pr-8 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer focus:outline-none ${
                isDaylightUI
                  ? 'bg-slate-100 border-slate-300 text-slate-800 hover:border-sky-500'
                  : 'bg-[#0B0F1A] border-slate-700 text-slate-100 hover:border-sky-500/60'
              }`}
            >
              {CONSTELLATION_SHELLS.map((sh) => (
                <option key={sh.id} value={sh.id}>
                  {sh.shortLabel}
                </option>
              ))}
            </select>
          </div>

          {/* Right: Simulate Debris Avoidance, Daylight/Dark Toggle & ? Guide */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleSimulateDebrisAvoidance}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                debrisAlertActive
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/25'
                  : 'bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-md shadow-sky-500/25'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>
                {debrisAlertActive ? 'Debris Maneuver Active' : 'Simulate Debris Avoidance'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setThemeMode((t) => (t === 'dark' ? 'daylight' : 'dark'))}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition cursor-pointer ${
                isDaylightUI
                  ? 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800'
                  : 'bg-[#0B0F1A] border-slate-700 text-slate-200 hover:border-slate-500'
              }`}
            >
              {isDaylightUI ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-sky-400" />
                  <span className="hidden sm:inline">Deep Space</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Daylight Mission</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsGuideOpen(true)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition cursor-pointer ${
                isDaylightUI
                  ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                  : 'bg-[#0B0F1A] border-slate-700 text-slate-200 hover:border-slate-500'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-sky-400" />
              <span>? Guide</span>
            </button>
          </div>
        </div>

        {/* Navigation Pills Bar */}
        <div
          className={`border-t ${
            isDaylightUI
              ? 'border-slate-200/80 bg-slate-50/90'
              : 'border-slate-800/80 bg-[#080B14]/90'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center gap-2">
            {[
              { id: 'constellation', label: '01. Orbital Constellation', icon: Globe },
              { id: 'booster', label: '02. Booster & Launch Sim', icon: Rocket },
              { id: 'downlink', label: '03. Optical Downlink Mesh', icon: Radio },
              { id: 'manifest', label: '04. Payload Manifest', icon: ShieldCheck }
            ].map((tab) => {
              const IconComp = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
                    isActive
                      ? 'bg-sky-500 text-slate-950 font-bold shadow-md shadow-sky-500/20'
                      : isDaylightUI
                      ? 'text-slate-600 hover:bg-slate-200/70'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* ====================================================================
          MAIN MISSION CONTROL WORKSPACE
         ==================================================================== */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-5 flex-1 flex flex-col gap-5">
        {/* TOP 4 LIVE ORBITAL KPI CARDS */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* KPI 1: Active Constellation Nodes */}
          <div className={`rounded-2xl p-4 border ${cardBg}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                Active Constellation Nodes
              </span>
              <Satellite className="w-4 h-4 text-sky-400" />
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-sky-400">
              {liveTelemetry.totalNodes} / {liveTelemetry.totalNodes}{' '}
              <span className="text-sm font-semibold">Nominal</span>
            </p>
            <p className="text-xs text-emerald-500 font-medium mt-1">
              {liveTelemetry.linkUptimePct}% Laser Link Uptime
            </p>
          </div>

          {/* KPI 2: Global Optical Throughput */}
          <div className={`rounded-2xl p-4 border ${cardBg}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                Global Optical Throughput
              </span>
              <Wifi className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-emerald-500">
              {liveTelemetry.globalThroughputTbps} Tbps
            </p>
            <p className={`text-xs font-medium mt-1 ${mutedText}`}>
              {liveTelemetry.medianLatencyMs} ms Median Latency
            </p>
          </div>

          {/* KPI 3: Orbital Altitude & Velocity */}
          <div className={`rounded-2xl p-4 border ${cardBg}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                Orbital Altitude &amp; Velocity
              </span>
              <Compass className="w-4 h-4 text-indigo-400" />
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight">
              {liveTelemetry.liveAltitudeKm} km {currentShell.orbitType}
            </p>
            <p className="text-xs text-indigo-400 font-medium mt-1">
              {liveTelemetry.orbitalVelocityKms} km/s Orbital Speed
            </p>
          </div>

          {/* KPI 4: Booster Reusability Savings */}
          <div className={`rounded-2xl p-4 border ${cardBg}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                Booster Reusability Savings
              </span>
              <Rocket className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-amber-400">
              ${liveTelemetry.boosterSavingsMillions}M Saved
            </p>
            <p className={`text-xs font-medium mt-1 ${mutedText}`}>
              Flight #16 Autonomous Landing ({liveTelemetry.recoveryMarginPct}%)
            </p>
          </div>
        </section>

        {/* ==================================================================
            MODULE 1: INTERACTIVE LEO SATELLITE CONSTELLATION & EARTH TELEMETRY
           ================================================================== */}
        {activeTab === 'constellation' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left/Center (8 Cols): Interactive SVG Orbital Globe & Controls */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className={`rounded-3xl p-4 sm:p-5 border ${cardBg}`}>
                {/* Orbital Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                  <button
                    type="button"
                    onClick={() => setIsOrbitMoving((m) => !m)}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center gap-1.5 transition cursor-pointer"
                  >
                    {isOrbitMoving ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>Pause Orbital Motion</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>Play Orbital Motion</span>
                      </>
                    )}
                  </button>

                  {/* Overlay Mode Toggle: Laser Mesh vs Thermal & Radiation Belt */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setOverlayMode('laser')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                        overlayMode === 'laser'
                          ? 'bg-emerald-500 border-emerald-500 text-slate-950 font-bold'
                          : isDaylightUI
                          ? 'bg-slate-100 border-slate-300 text-slate-700'
                          : 'bg-[#080B14] border-slate-700 text-slate-300'
                      }`}
                    >
                      Laser Mesh
                    </button>
                    <button
                      type="button"
                      onClick={() => setOverlayMode('radiation')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                        overlayMode === 'radiation'
                          ? 'bg-amber-500 border-amber-500 text-slate-950 font-bold'
                          : isDaylightUI
                          ? 'bg-slate-100 border-slate-300 text-slate-700'
                          : 'bg-[#080B14] border-slate-700 text-slate-300'
                      }`}
                    >
                      Thermal &amp; Radiation Belt
                    </button>
                  </div>
                </div>

                {/* Interactive SVG Earth & Satellite Constellation Mesh */}
                <OrbitalConstellationSVG
                  shell={currentShell}
                  satellites={satellites}
                  selectedSatId={selectedSatId}
                  onSelectSat={handleSelectSatellite}
                  isOrbitMoving={isOrbitMoving}
                  overlayMode={overlayMode}
                  debrisAlertActive={debrisAlertActive}
                  isDaylightUI={isDaylightUI}
                />
              </div>
            </div>

            {/* Right (4 Cols): Satellite Roster List */}
            <div className={`lg:col-span-4 rounded-3xl p-5 border flex flex-col gap-3 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                    Active Orbital Spacecrafts
                  </span>
                  <h2 className="text-base font-bold mt-0.5">
                    Satellite Roster ({satellites.length} Tracked)
                  </h2>
                </div>
                <Crosshair className="w-4 h-4 text-sky-400" />
              </div>

              <div className="space-y-2 max-h-[440px] overflow-y-auto pr-1">
                {satellites.map((sat) => {
                  const isSelected = sat.id === selectedSatId;
                  const badgeStyle =
                    sat.status === 'Debris Avoidance'
                      ? 'bg-amber-500/15 border-amber-400/40 text-amber-400'
                      : sat.status === 'Orbit Raise'
                      ? 'bg-indigo-500/15 border-indigo-400/40 text-indigo-400'
                      : 'bg-sky-500/15 border-sky-400/40 text-sky-400';

                  return (
                    <button
                      key={sat.id}
                      type="button"
                      onClick={() => handleSelectSatellite(sat.id)}
                      className={`w-full text-left p-3 rounded-2xl border transition cursor-pointer ${
                        isSelected
                          ? 'border-sky-400 bg-sky-500/10'
                          : `${subPanelBg} hover:border-sky-400/45`
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-sky-400">
                          {sat.id}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border ${badgeStyle}`}
                        >
                          {sat.status}
                        </span>
                      </div>

                      <div className={`flex items-center justify-between text-[11px] mt-1.5 ${mutedText}`}>
                        <span className="truncate">{sat.planeLabel}</span>
                        <span className="font-mono font-semibold shrink-0 ml-2">
                          {sat.altitudeKm} km
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ==================================================================
            MODULE 2: REUSABLE BOOSTER LANDING & ASCENT TELEMETRY SIMULATOR
           ================================================================== */}
        {activeTab === 'booster' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left (5 Cols): Mission Profiles & 4 Flight Dynamics Sliders */}
            <div className={`lg:col-span-5 rounded-3xl p-5 border flex flex-col gap-5 ${cardBg}`}>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                    Launch Vehicle &amp; Recovery Dynamics
                  </span>
                  <Sliders className="w-4 h-4 text-indigo-400" />
                </div>

                {/* 3 One-Click Mission Profiles */}
                <div className="grid grid-cols-3 gap-2 mt-3">
                  {[
                    { id: 'leo', label: 'LEO Rideshare Heavy' },
                    { id: 'gto', label: 'GTO High-Energy' },
                    { id: 'rtls', label: 'RTLS Droneship' }
                  ].map((prof) => (
                    <button
                      key={prof.id}
                      type="button"
                      onClick={() => applyBoosterProfile(prof.id)}
                      className={`py-2 px-2.5 rounded-xl text-[11px] font-semibold border transition cursor-pointer ${
                        isDaylightUI
                          ? 'bg-slate-100 border-slate-300 text-slate-800 hover:border-indigo-500 hover:bg-indigo-50'
                          : 'bg-[#080B14] border-slate-700 text-slate-200 hover:border-indigo-400/60 hover:bg-indigo-500/10'
                      }`}
                    >
                      {prof.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 4 Flight Dynamics Sliders */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span>Payload Mass to Orbit</span>
                    <span className="font-mono text-sky-400">
                      {payloadMassKg.toLocaleString()} kg
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2000}
                    max={18500}
                    step={250}
                    value={payloadMassKg}
                    onChange={(e) => setPayloadMassKg(Number(e.target.value))}
                    className="w-full accent-sky-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span>Stage-1 Ascent Throttle Profile</span>
                    <span className="font-mono text-indigo-400">{ascentThrottlePct}%</span>
                  </div>
                  <input
                    type="range"
                    min={70}
                    max={100}
                    step={1}
                    value={ascentThrottlePct}
                    onChange={(e) => setAscentThrottlePct(Number(e.target.value))}
                    className="w-full accent-indigo-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span>Propellant Landing Reserve</span>
                    <span className="font-mono text-emerald-500">{landingReservePct}%</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={18}
                    step={1}
                    value={landingReservePct}
                    onChange={(e) => setLandingReservePct(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span>Upper-Stage Isp Efficiency</span>
                    <span className="font-mono text-amber-400">{upperStageIsp} s</span>
                  </div>
                  <input
                    type="range"
                    min={330}
                    max={365}
                    step={1}
                    value={upperStageIsp}
                    onChange={(e) => setUpperStageIsp(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
              </div>

              {/* Stage Separation & Propulsive Recovery Telemetry */}
              <div className={`p-4 rounded-2xl border space-y-2 ${subPanelBg}`}>
                <div className="flex justify-between text-xs">
                  <span className={mutedText}>Booster Apogee Peak</span>
                  <span className="font-mono font-bold text-indigo-400">
                    {boosterTrajectory.apogeeKm} km
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className={mutedText}>Peak Stage-1 Velocity</span>
                  <span className="font-mono font-bold text-emerald-500">
                    {boosterTrajectory.maxVelKms} km/s
                  </span>
                </div>
              </div>
            </div>

            {/* Right (7 Cols): Ascent & Propulsive Landing Trajectory SVG Curve */}
            <div className={`lg:col-span-7 rounded-3xl p-5 border flex flex-col gap-4 ${cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                    Autonomous First-Stage Recovery Telemetry (T+00:00 → T+08:45)
                  </span>
                  <h2 className="text-base sm:text-lg font-bold mt-0.5">
                    Ascent &amp; Propulsive Landing Trajectory Curve
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 border border-emerald-400/40 text-emerald-500">
                  Savings: ${liveTelemetry.boosterSavingsMillions}M
                </span>
              </div>

              <BoosterTrajectorySVG
                trajectoryPoints={boosterTrajectory.points}
                landingSuccessPct={liveTelemetry.recoveryMarginPct}
                isDaylightUI={isDaylightUI}
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                  <p className={`text-[11px] font-semibold uppercase ${mutedText}`}>
                    Max-Q Dynamic Pressure
                  </p>
                  <p className="text-lg font-bold text-sky-400 mt-1">
                    {Math.round(28.5 * (ascentThrottlePct / 100))} kPa @ T+01:12
                  </p>
                </div>
                <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                  <p className={`text-[11px] font-semibold uppercase ${mutedText}`}>
                    Droneship Touchdown Margin
                  </p>
                  <p className="text-lg font-bold text-emerald-500 mt-1">
                    ±0.42 m • {liveTelemetry.recoveryMarginPct}%
                  </p>
                </div>
                <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                  <p className={`text-[11px] font-semibold uppercase ${mutedText}`}>
                    Turnaround Refurbish Window
                  </p>
                  <p className="text-lg font-bold text-indigo-400 mt-1">
                    14 Days • Flight #17 Ready
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ==================================================================
            MODULE 3: OPTICAL LASER DOWNLINK & GROUND STATION BANDWIDTH ROUTER
           ================================================================== */}
        {activeTab === 'downlink' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left (5 Cols): Traffic Allocation Sliders & Routing Priority */}
            <div className={`lg:col-span-5 rounded-3xl p-5 border flex flex-col gap-5 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                    Optical Backbone QoS Allocation
                  </span>
                  <h2 className="text-base sm:text-lg font-bold mt-0.5">
                    Bandwidth &amp; Laser Routing Priority
                  </h2>
                </div>
                <Radio className="w-4 h-4 text-emerald-500" />
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span>Enterprise Maritime &amp; Aviation</span>
                    <span className="font-mono text-sky-400">
                      {maritimeSharePct}% (
                      {((liveTelemetry.globalThroughputTbps * maritimeSharePct) / 100).toFixed(2)}{' '}
                      Tbps)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={70}
                    value={maritimeSharePct}
                    onChange={(e) => setMaritimeSharePct(Number(e.target.value))}
                    className="w-full accent-sky-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span>Sovereign Earth Observation</span>
                    <span className="font-mono text-indigo-400">
                      {earthObsSharePct}% (
                      {((liveTelemetry.globalThroughputTbps * earthObsSharePct) / 100).toFixed(2)}{' '}
                      Tbps)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={70}
                    value={earthObsSharePct}
                    onChange={(e) => setEarthObsSharePct(Number(e.target.value))}
                    className="w-full accent-indigo-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span>Hyperscale Cloud Backhaul</span>
                    <span className="font-mono text-emerald-500">
                      {cloudBackhaulSharePct}% (
                      {(
                        (liveTelemetry.globalThroughputTbps * cloudBackhaulSharePct) /
                        100
                      ).toFixed(2)}{' '}
                      Tbps)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={70}
                    value={cloudBackhaulSharePct}
                    onChange={(e) => setCloudBackhaulSharePct(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Optical Routing Priority Toggle */}
              <div className={`p-4 rounded-2xl border space-y-3 ${subPanelBg}`}>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold">Auto-Adaptive Cloud &amp; Weather Reroute</p>
                    <p className={`text-[11px] mt-0.5 ${mutedText}`}>
                      Bypasses tropospheric cloud attenuation via 100Gbps ISL cross-links
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAdaptiveWeatherReroute((v) => !v)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      adaptiveWeatherReroute
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-slate-700 text-slate-200'
                    }`}
                  >
                    {adaptiveWeatherReroute ? 'Active' : 'Manual'}
                  </button>
                </div>

                <div className="pt-2 border-t border-slate-800/30 flex items-center justify-between text-xs font-mono">
                  <span className={mutedText}>Combined Allocation Weight</span>
                  <span className="text-sky-400 font-bold">{totalAllocationSum}% Normalized</span>
                </div>
              </div>
            </div>

            {/* Right (7 Cols): Global Ground-Station Bandwidth & Weather Attenuation Matrix */}
            <div className={`lg:col-span-7 rounded-3xl p-5 border flex flex-col gap-4 ${cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                    1550nm Free-Space Optical Ground Gateways
                  </span>
                  <h2 className="text-base sm:text-lg font-bold mt-0.5">
                    Global Ground-Station Bandwidth &amp; Weather Attenuation Matrix
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-indigo-500/15 border border-indigo-400/40 text-indigo-400">
                  AES-256-GCM Quantum-Safe
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {GROUND_STATIONS.map((gs) => {
                  const effectiveAtten = adaptiveWeatherReroute
                    ? Math.max(0.2, Number((gs.attenuationDb * 0.65).toFixed(2)))
                    : gs.attenuationDb;
                  const packetLossPct = adaptiveWeatherReroute ? '0.001%' : '0.014%';

                  return (
                    <div key={gs.id} className={`p-4 rounded-2xl border ${subPanelBg}`}>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold">{gs.name}</p>
                          <p className={`text-[11px] mt-0.5 ${mutedText}`}>{gs.region}</p>
                        </div>
                        <span className="px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold bg-emerald-500/15 border border-emerald-400/40 text-emerald-500">
                          {gs.capacityGbps} Gbps
                        </span>
                      </div>

                      <div className="mt-3 space-y-1.5 text-xs">
                        <div className="flex justify-between">
                          <span className={mutedText}>Atmospheric Status</span>
                          <span className="font-semibold text-sky-400">{gs.weatherStatus}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className={mutedText}>Optical Attenuation</span>
                          <span className="font-mono text-amber-400">{effectiveAtten} dB</span>
                        </div>
                        <div className="flex justify-between">
                          <span className={mutedText}>Packet Loss / Crypto</span>
                          <span className="font-mono text-emerald-500">
                            {packetLossPct} • AES-256-GCM
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ==================================================================
            MODULE 4: COMMERCIAL PAYLOAD LAUNCH MANIFEST & RESERVATION LEDGER
           ================================================================== */}
        {activeTab === 'manifest' && (
          <section className={`rounded-3xl p-5 border flex flex-col gap-4 ${cardBg}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  Upcoming Rideshare &amp; Dedicated Orbital Missions
                </span>
                <h2 className="text-base sm:text-lg font-bold mt-0.5">
                  Commercial Payload Launch Manifest &amp; Reservation Ledger
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative w-full sm:w-56">
                  <Search
                    className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${mutedText}`}
                  />
                  <input
                    type="text"
                    value={manifestSearch}
                    onChange={(e) => setManifestSearch(e.target.value)}
                    placeholder="Search flights or payloads..."
                    className={`w-full pl-8 pr-3 py-1.5 rounded-xl text-xs border focus:outline-none ${
                      isDaylightUI
                        ? 'bg-slate-50 border-slate-300 text-slate-900'
                        : 'bg-[#080B14] border-slate-700 text-slate-100'
                    }`}
                  />
                </div>

                <select
                  aria-label="Filter by Target Orbit"
                  value={manifestOrbitFilter}
                  onChange={(e) => setManifestOrbitFilter(e.target.value)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer focus:outline-none ${
                    isDaylightUI
                      ? 'bg-slate-50 border-slate-300 text-slate-800'
                      : 'bg-[#080B14] border-slate-700 text-slate-100'
                  }`}
                >
                  <option>All Orbits</option>
                  <option>LEO 550 km</option>
                  <option>SSO-4 Polar</option>
                  <option>MEO / GTO</option>
                </select>

                <button
                  type="button"
                  onClick={handleExportManifestCsv}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition cursor-pointer ${
                    isDaylightUI
                      ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
                      : 'bg-[#080B14] border-slate-700 text-slate-100 hover:border-sky-400'
                  }`}
                >
                  <Download className="w-3.5 h-3.5 text-sky-400" />
                  <span>Export Launch Manifest (.CSV)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setBookingSubmitted(false);
                    setIsBookingModalOpen(true);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-md shadow-sky-500/20 flex items-center gap-1.5 transition cursor-pointer"
                >
                  <span>Book Payload Slot</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Status Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Flight Ready', 'Integrating', 'Scheduled'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setManifestStatusFilter(st)}
                  className={`px-3 py-1 rounded-xl text-[11px] font-semibold border transition cursor-pointer ${
                    manifestStatusFilter === st
                      ? 'bg-sky-500 border-sky-500 text-slate-950 font-bold'
                      : `${subPanelBg} hover:border-sky-400/50`
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {/* Responsive Launch Manifest Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-800/40">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr
                    className={
                      isDaylightUI
                        ? 'bg-slate-100 text-slate-600 border-b border-slate-200'
                        : 'bg-[#080B14] text-slate-400 border-b border-slate-800'
                    }
                  >
                    <th className="py-2.5 px-3.5 font-semibold">Flight ID</th>
                    <th className="py-2.5 px-3.5 font-semibold">Mission &amp; Payload Customer</th>
                    <th className="py-2.5 px-3.5 font-semibold hidden md:table-cell">Target Orbit</th>
                    <th className="py-2.5 px-3.5 font-semibold">Status</th>
                    <th className="py-2.5 px-3.5 font-semibold text-right">Payload Mass</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/30">
                  {filteredManifest.map((row) => (
                    <tr
                      key={row.id}
                      className={isDaylightUI ? 'hover:bg-slate-50' : 'hover:bg-slate-800/30'}
                    >
                      <td className="py-3 px-3.5 font-mono text-[11px] text-sky-400 whitespace-nowrap">
                        {row.id}
                      </td>
                      <td className="py-3 px-3.5">
                        <p className="font-bold">{row.missionName}</p>
                        <p className={`text-[11px] mt-0.5 ${mutedText}`}>
                          {row.customer} • {row.boosterId} ({row.launchWindow})
                        </p>
                      </td>
                      <td className="py-3 px-3.5 font-mono text-indigo-400 hidden md:table-cell whitespace-nowrap">
                        {row.orbitTarget}
                      </td>
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <span
                          className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold border ${
                            row.status === 'Flight Ready'
                              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500'
                              : row.status === 'Integrating'
                              ? 'bg-amber-500/15 border-amber-500/40 text-amber-400'
                              : 'bg-sky-500/15 border-sky-400/40 text-sky-400'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3 px-3.5 font-mono font-bold text-right whitespace-nowrap text-sky-400">
                        {row.payloadMassKg.toLocaleString()} kg
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      {/* ====================================================================
          SLIDE-OVER SATELLITE TELEMETRY & ATTITUDE INSPECTOR DRAWER
         ==================================================================== */}
      {isInspectorOpen && selectedSat && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex justify-end">
          <div
            className={`w-full max-w-md h-full border-l p-6 flex flex-col justify-between overflow-y-auto ${cardBg}`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono font-bold text-sky-400">
                    {selectedSat.id} • {selectedSat.planeLabel.toUpperCase()}
                  </span>
                  <h3 className="text-xl font-bold mt-0.5">{selectedSat.name}</h3>
                  <p className={`text-xs mt-0.5 ${mutedText}`}>
                    Optical ISL Peers: {selectedSat.laserPeers.join(', ')}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsInspectorOpen(false)}
                  aria-label="Close Satellite Telemetry Inspector"
                  className="w-8 h-8 rounded-full border border-slate-700/60 flex items-center justify-center hover:bg-slate-800/40 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Active Spacecraft Sub-System Directive */}
              <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                <span className={`text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
                  Active Attitude &amp; Payload Directive
                </span>
                <p className="text-xs sm:text-sm font-bold text-emerald-500 mt-1">
                  {selectedSat.missionNote}
                </p>
              </div>

              {/* 4 Live Attitude & Propulsion Telemetry Cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                  <span className={`text-[11px] font-semibold ${mutedText}`}>Orbital Altitude</span>
                  <p className="text-xl font-bold font-mono text-sky-400 mt-1">
                    {selectedSat.altitudeKm} km
                  </p>
                </div>

                <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                  <span className={`text-[11px] font-semibold ${mutedText}`}>
                    Solar Array Output
                  </span>
                  <p className="text-xl font-bold font-mono text-amber-400 mt-1">
                    {selectedSat.solarOutputKw} kW
                  </p>
                </div>

                <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                  <span className={`text-[11px] font-semibold ${mutedText}`}>
                    Reaction Wheel RPM
                  </span>
                  <p className="text-xl font-bold font-mono text-indigo-400 mt-1">
                    {selectedSat.reactionWheelRpm.toLocaleString()}
                  </p>
                </div>

                <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                  <span className={`text-[11px] font-semibold ${mutedText}`}>
                    Ion Thruster Propellant
                  </span>
                  <p className="text-xl font-bold font-mono text-emerald-500 mt-1">
                    {selectedSat.ionPropellantPct}%
                  </p>
                </div>
              </div>

              {/* ADCS & Laser Terminal Status */}
              <div className={`p-4 rounded-2xl border space-y-2 text-xs ${subPanelBg}`}>
                <div className="flex items-center justify-between font-bold text-sky-400">
                  <span>3-Axis Star-Tracker ADCS</span>
                  <span>0.002° Pointing Lock</span>
                </div>
                <p className={`leading-relaxed ${mutedText}`}>
                  Quad optical laser terminals locked at 100 Gbps full-duplex. Autonomous conjunction
                  screening armed with 24-hour TLE ephemeris propagation.
                </p>
              </div>
            </div>

            {/* Execute Orbit Raise Burn / Trigger Debris Avoidance Maneuver */}
            <div className="pt-4 border-t border-slate-800/40 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => handleOrbitRaiseBurn(selectedSat.id)}
                className="w-full py-3 rounded-2xl text-xs font-bold bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                <span>Execute Orbit Raise Burn</span>
              </button>

              <button
                type="button"
                onClick={() => handleDebrisManeuverForSat(selectedSat.id)}
                className="w-full py-3 rounded-2xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <AlertTriangle className="w-4 h-4" />
                <span>Trigger Debris Avoidance Maneuver</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MISSION CONTROL GUIDE MODAL ('? Guide')
         ==================================================================== */}
      {isGuideOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`relative w-full max-w-xl rounded-3xl p-6 sm:p-7 border ${cardBg}`}>
            <button
              type="button"
              onClick={() => setIsGuideOpen(false)}
              aria-label="Close Mission Control Guide"
              className="absolute top-4 right-4 w-8 h-8 rounded-full border border-slate-700/60 flex items-center justify-center hover:bg-slate-800/40 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-sky-400">
              AetherOrbit • Flight Director Operations Handbook
            </span>
            <h3 className="text-xl font-bold mt-1 mb-4">
              How to Operate the Constellation &amp; Launch Telemetry OS
            </h3>

            <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
              <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                <p className="font-bold text-sky-400 mb-1">01. Orbital Constellation</p>
                <p className={mutedText}>
                  Monitor satellites orbiting Earth with live ground-station optical laser handoffs,
                  switch between <strong>Laser Mesh</strong> and{' '}
                  <strong>Thermal &amp; Radiation Belt</strong> overlays, and click any satellite
                  node to execute orbit-raise or debris-avoidance burns.
                </p>
              </div>
              <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                <p className="font-bold text-indigo-400 mb-1">02. Booster &amp; Launch Sim</p>
                <p className={mutedText}>
                  Simulate payload mass, Stage-1 ascent throttle, landing propellant reserve, and
                  upper-stage Isp across <code>Max-Q</code>, <code>MECO</code>,{' '}
                  <code>Entry Burn</code>, and <code>Autonomous Droneship Touchdown</code>.
                </p>
              </div>
              <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                <p className="font-bold text-emerald-500 mb-1">
                  03. Optical Downlink Mesh &amp; 04. Payload Manifest
                </p>
                <p className={mutedText}>
                  Route global optical throughput across enterprise sectors, inspect ground gateway
                  weather attenuation, export the manifest to <code>.CSV</code>, or reserve a
                  payload slot.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          BOOK PAYLOAD SLOT RESERVATION MODAL
         ==================================================================== */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`relative w-full max-w-lg rounded-3xl p-6 sm:p-7 border ${cardBg}`}>
            <button
              type="button"
              onClick={() => setIsBookingModalOpen(false)}
              aria-label="Close Payload Booking Modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full border border-slate-700/60 flex items-center justify-center hover:bg-slate-800/40 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-sky-400">
              Launch Range &amp; Rideshare Integration
            </span>
            <h3 className="text-xl font-bold mt-1 mb-1">Book Commercial Payload Launch Slot</h3>
            <p className={`text-xs mb-4 ${mutedText}`}>
              Modeled Booster Recovery: {liveTelemetry.recoveryMarginPct}% • Reusability Savings $
              {liveTelemetry.boosterSavingsMillions}M
            </p>

            {bookingSubmitted ? (
              <div className={`p-5 rounded-2xl border text-center ${subPanelBg}`}>
                <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-500 flex items-center justify-center mx-auto mb-3">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-base mb-1">
                  Payload Interface Control Document (ICD) Reserved
                </h4>
                <p className={`text-xs leading-relaxed mb-4 ${mutedText}`}>
                  AetherOrbit Mission Integration Engineering has reserved a dispenser port and
                  telemetry checkout window for <strong>{bookingForm.organization}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setIsBookingModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-sky-500 text-slate-950 cursor-pointer"
                >
                  Return to Mission Control
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className={`block font-semibold mb-1 ${mutedText}`}>
                    Spacecraft Operator / Agency Name
                  </label>
                  <input
                    type="text"
                    required
                    value={bookingForm.organization}
                    onChange={(e) =>
                      setBookingForm((f) => ({ ...f, organization: e.target.value }))
                    }
                    placeholder="e.g. Orbital Dynamics Earth Imaging"
                    className={`w-full px-3.5 py-2.5 rounded-xl border focus:outline-none ${
                      isDaylightUI
                        ? 'bg-slate-50 border-slate-300 text-slate-900'
                        : 'bg-[#080B14] border-slate-700 text-slate-100'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block font-semibold mb-1 ${mutedText}`}>
                    Mission Director Email
                  </label>
                  <input
                    type="email"
                    required
                    value={bookingForm.contactEmail}
                    onChange={(e) =>
                      setBookingForm((f) => ({ ...f, contactEmail: e.target.value }))
                    }
                    placeholder="flight.ops@orbitaldynamics.space"
                    className={`w-full px-3.5 py-2.5 rounded-xl border focus:outline-none ${
                      isDaylightUI
                        ? 'bg-slate-50 border-slate-300 text-slate-900'
                        : 'bg-[#080B14] border-slate-700 text-slate-100'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={`block font-semibold mb-1 ${mutedText}`}>Target Orbit</label>
                    <select
                      value={bookingForm.targetOrbit}
                      onChange={(e) =>
                        setBookingForm((f) => ({ ...f, targetOrbit: e.target.value }))
                      }
                      className={`w-full px-3 py-2.5 rounded-xl border focus:outline-none ${
                        isDaylightUI
                          ? 'bg-slate-50 border-slate-300 text-slate-900'
                          : 'bg-[#080B14] border-slate-700 text-slate-100'
                      }`}
                    >
                      <option>LEO 550 km Polar Optical</option>
                      <option>SSO-4 Sun-Synchronous 612 km</option>
                      <option>MEO-2 Equatorial Relay</option>
                    </select>
                  </div>

                  <div>
                    <label className={`block font-semibold mb-1 ${mutedText}`}>
                      Payload Separation Class
                    </label>
                    <select
                      value={bookingForm.payloadMass}
                      onChange={(e) =>
                        setBookingForm((f) => ({ ...f, payloadMass: e.target.value }))
                      }
                      className={`w-full px-3 py-2.5 rounded-xl border focus:outline-none ${
                        isDaylightUI
                          ? 'bg-slate-50 border-slate-300 text-slate-900'
                          : 'bg-[#080B14] border-slate-700 text-slate-100'
                      }`}
                    >
                      <option>4,500 kg • Dedicated ESPA Ring</option>
                      <option>14,000 kg • Full Fairing Dedicated</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl font-bold text-xs sm:text-sm bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-lg shadow-sky-500/20 flex items-center justify-center gap-2 transition cursor-pointer mt-2"
                >
                  <Rocket className="w-4 h-4" />
                  <span>Confirm Payload Manifest Reservation</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}