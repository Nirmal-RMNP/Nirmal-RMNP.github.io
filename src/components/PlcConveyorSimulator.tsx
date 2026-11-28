import { useEffect, useState } from 'react';
import { AlertTriangle, PackagePlus, Play, RotateCcw, ShieldAlert, Square } from 'lucide-react';
import { SpotlightCard } from './MotionPrimitives';

type FaultReason = 'none' | 'estop' | 'jam';

export function PlcConveyorSimulator() {
  const [isRunning, setIsRunning] = useState(false);
  const [fault, setFault] = useState<FaultReason>('none');
  const [partPos, setPartPos] = useState<number | null>(null);
  const [partsIndexed, setPartsIndexed] = useState(0);
  const [sensorActive, setSensorActive] = useState(false);
  const [diverterActive, setDiverterActive] = useState(false);

  const hasFault = fault !== 'none';
  const motorEnergized = isRunning && !hasFault;

  useEffect(() => {
    if (!motorEnergized || partPos === null) return;

    const intervalId = window.setInterval(() => {
      setPartPos((prev) => {
        if (prev === null) return null;
        const next = prev + 2.6;
        if (next >= 100) {
          setPartsIndexed((count) => count + 1);
          setSensorActive(false);
          setDiverterActive(false);
          return null;
        }
        setSensorActive(next >= 44 && next <= 60);
        setDiverterActive(next >= 74 && next <= 92);
        return next;
      });
    }, 55);

    return () => window.clearInterval(intervalId);
  }, [motorEnergized, partPos]);

  const handleStart = () => {
    if (hasFault) return;
    setIsRunning(true);
    if (partPos === null) {
      setPartPos(8);
    }
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleFeedPart = () => {
    if (hasFault) return;
    setIsRunning(true);
    setPartPos(8);
    setSensorActive(false);
    setDiverterActive(false);
  };

  const handleTriggerJam = () => {
    setFault('jam');
    setIsRunning(false);
    setSensorActive(true);
    if (partPos === null) {
      setPartPos(52);
    }
  };

  const handleEmergencyStop = () => {
    setFault('estop');
    setIsRunning(false);
    setDiverterActive(false);
  };

  const handleResetFault = () => {
    setFault('none');
    setSensorActive(false);
    setDiverterActive(false);
    setPartPos(null);
  };

  const statusText =
    fault === 'estop'
      ? 'Fault: E-Stop Interlock Open (I0.3)'
      : fault === 'jam'
        ? 'Fault: Optical Sensor Jam Detected (I0.2)'
        : motorEnergized
          ? 'Running · Conveyor Drive Q0.0 Energized'
          : 'Idle · Ready for Start Pulse';

  const statusColorClass = hasFault
    ? 'text-amber-300'
    : motorEnergized
      ? 'text-[#67e8f9]'
      : 'text-[#aab7ca]';

  return (
    <div className="mt-10">
      <SpotlightCard className="liquid-glass rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-400/15 pb-5 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs text-[#67e8f9]">
              Interactive Engineering Bench · IEC Ladder Logic
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-[#eef3fb] sm:text-2xl">
              PLC Conveyor &amp; Interlock Simulator
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm text-[#aab7ca]">
              Test the sequential seal-in motor latch, optical part indexing, pneumatic diverter
              timing, and fail-safe Emergency Stop interlock directly below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs">
            <div>
              <span className="block text-[#94a3b8]">Controller State</span>
              <span className={`font-mono-tech mt-0.5 block font-medium ${statusColorClass}`}>
                {statusText}
              </span>
            </div>
            <div className="border-l border-slate-400/15 pl-5">
              <span className="block text-[#94a3b8]">Parts Indexed (C0)</span>
              <span className="font-mono-tech mt-0.5 block text-base font-bold text-[#eef3fb]">
                {String(partsIndexed).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Control Bar */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleStart}
            disabled={hasFault}
            className="liquid-glass-cta inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-[#07111e] transition-opacity duration-150 hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Start Conveyor</span>
          </button>

          <button
            type="button"
            onClick={handleStop}
            disabled={!isRunning}
            className="liquid-glass inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#eef3fb] transition-colors duration-150 hover:border-[#67e8f9]/60 hover:text-[#67e8f9] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            <Square className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Stop</span>
          </button>

          <button
            type="button"
            onClick={handleFeedPart}
            disabled={hasFault}
            className="liquid-glass inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#eef3fb] transition-colors duration-150 hover:border-[#67e8f9]/60 hover:text-[#67e8f9] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            <PackagePlus className="h-3.5 w-3.5 text-[#67e8f9]" aria-hidden="true" />
            <span>Feed Workpiece</span>
          </button>

          <button
            type="button"
            onClick={handleTriggerJam}
            className="liquid-glass inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-amber-200 transition-colors duration-150 hover:border-amber-300/60 whitespace-nowrap shrink-0"
          >
            <AlertTriangle className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            <span>Simulate Jam</span>
          </button>

          <button
            type="button"
            onClick={handleEmergencyStop}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-rose-400/40 bg-rose-500/15 px-4 py-2 text-xs font-semibold text-rose-200 transition-colors duration-150 hover:border-rose-300 hover:bg-rose-500/25 whitespace-nowrap shrink-0"
          >
            <ShieldAlert className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
            <span>Emergency Stop</span>
          </button>

          {hasFault && (
            <button
              type="button"
              onClick={handleResetFault}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#67e8f9]/60 bg-[#67e8f9]/15 px-4 py-2 text-xs font-semibold text-[#67e8f9] transition-colors duration-150 hover:bg-[#67e8f9]/25 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Interlock</span>
            </button>
          )}
        </div>

        {/* Visual Conveyor + Live Ladder Rungs Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Animated Plant Floor Conveyor Diagram */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-400/15 bg-[#070c18]/80 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#94a3b8]">
              <span className="font-mono-tech">Station 01 · Conveyor Line</span>
              <span className="font-mono-tech text-[#cbd5e1]">
                Motor Q0.0: {motorEnergized ? 'ON' : 'OFF'} · Optical I0.1:{' '}
                {sensorActive ? 'HIGH' : 'LOW'} · Gate Q0.2: {diverterActive ? 'OPEN' : 'HOME'}
              </span>
            </div>

            <div className="relative my-5 w-full overflow-hidden">
              <svg
                viewBox="0 0 600 175"
                role="img"
                aria-label="Live PLC conveyor belt, optical sensor, workpiece, and pneumatic diverter diagram"
                className="h-auto w-full"
              >
                {/* Optical Sensor Arch (I0.1) */}
                <rect
                  x="292"
                  y="14"
                  width="36"
                  height="16"
                  rx="4"
                  fill="#101b2e"
                  stroke={sensorActive ? '#67e8f9' : '#475569'}
                  strokeWidth="1.5"
                />
                <line
                  x1="310"
                  y1="30"
                  x2="310"
                  y2="104"
                  stroke={fault === 'jam' ? '#fbbf24' : sensorActive ? '#67e8f9' : '#38bdf8'}
                  strokeWidth={sensorActive ? '2.2' : '1'}
                  strokeDasharray="4 4"
                  opacity={sensorActive ? 0.95 : 0.45}
                />
                <text
                  x="310"
                  y="10"
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Optical I0.1
                </text>

                {/* Pneumatic Diverter Gate (Q0.2) */}
                <rect
                  x="460"
                  y={diverterActive ? 34 : 56}
                  width="26"
                  height="42"
                  rx="4"
                  fill={diverterActive ? '#0ea5e9' : '#1e293b'}
                  fillOpacity={diverterActive ? 0.35 : 0.9}
                  stroke={diverterActive ? '#67e8f9' : '#475569'}
                  strokeWidth="1.5"
                />
                <text
                  x="473"
                  y="24"
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Gate Q0.2
                </text>

                {/* Moving Workpiece Package */}
                {partPos !== null && (
                  <g transform={`translate(${45 + (partPos / 100) * 475}, 68)`}>
                    <rect
                      x="0"
                      y="0"
                      width="40"
                      height="34"
                      rx="5"
                      fill={fault === 'jam' ? '#78350f' : '#0f2942'}
                      stroke={fault === 'jam' ? '#fbbf24' : '#67e8f9'}
                      strokeWidth="1.8"
                    />
                    <line
                      x1="8"
                      y1="12"
                      x2="32"
                      y2="12"
                      stroke="#67e8f9"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                    />
                    <text
                      x="20"
                      y="25"
                      textAnchor="middle"
                      fill="#eef3fb"
                      fontSize="9"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      UNIT
                    </text>
                  </g>
                )}

                {/* Conveyor Frame & Belt */}
                <rect
                  x="34"
                  y="104"
                  width="532"
                  height="32"
                  rx="16"
                  fill="#0f172a"
                  stroke={motorEnergized ? '#38bdf8' : '#334155'}
                  strokeWidth="1.8"
                />

                {/* Belt Roller Wheels */}
                {[58, 176, 294, 412, 542].map((cx) => (
                  <g key={cx}>
                    <circle
                      cx={cx}
                      cy="120"
                      r="10"
                      fill="#080d19"
                      stroke={motorEnergized ? '#67e8f9' : '#475569'}
                      strokeWidth="1.5"
                    />
                    <circle cx={cx} cy="120" r="3" fill={motorEnergized ? '#67e8f9' : '#64748b'} />
                  </g>
                ))}

                {/* Drive Motor Badge */}
                <text
                  x="58"
                  y="156"
                  textAnchor="middle"
                  fill={motorEnergized ? '#67e8f9' : '#94a3b8'}
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Drive Q0.0
                </text>
                <text
                  x="542"
                  y="156"
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Outfeed
                </text>
              </svg>
            </div>

            <p className="text-xs text-[#94a3b8]">
              Tip: Press <span className="text-[#eef3fb]">Start Conveyor</span> or{' '}
              <span className="text-[#eef3fb]">Feed Workpiece</span> to watch the workpiece trigger
              Optical <span className="font-mono-tech text-[#67e8f9]">I0.1</span> and Gate{' '}
              <span className="font-mono-tech text-[#67e8f9]">Q0.2</span>, then test{' '}
              <span className="text-rose-200">Emergency Stop</span>.
            </p>
          </div>

          {/* Real-Time 3-Rung Ladder Logic Visualizer */}
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-400/15 bg-[#070c18]/80 p-5 lg:col-span-5">
            <div className="flex items-center justify-between text-xs text-[#94a3b8]">
              <span className="font-mono-tech">PLC Ladder Scan</span>
              <span className="font-mono-tech text-[#67e8f9]">3 Active Rungs</span>
            </div>

            <div className="space-y-3 font-mono-tech text-[11px]">
              {/* Rung 01 */}
              <div className="rounded-xl border border-slate-400/15 bg-[#0b1324] p-3">
                <p className="text-[10px] text-[#94a3b8]">Rung 01 · Motor Latch &amp; Safety NC</p>
                <div className="mt-2 flex items-center justify-between gap-1.5">
                  <span
                    className={`rounded border px-2 py-1 ${
                      fault !== 'estop'
                        ? 'border-[#67e8f9]/60 bg-[#67e8f9]/10 text-[#67e8f9]'
                        : 'border-rose-400/50 bg-rose-500/10 text-rose-200'
                    }`}
                  >
                    |/I0.3|
                  </span>
                  <span className="h-px flex-1 bg-slate-600" />
                  <span
                    className={`rounded border px-2 py-1 ${
                      fault !== 'jam'
                        ? 'border-[#67e8f9]/60 bg-[#67e8f9]/10 text-[#67e8f9]'
                        : 'border-amber-400/50 bg-amber-500/10 text-amber-200'
                    }`}
                  >
                    |/I0.2|
                  </span>
                  <span className="h-px flex-1 bg-slate-600" />
                  <span
                    className={`rounded border px-2 py-1 ${
                      motorEnergized
                        ? 'border-[#67e8f9] bg-[#67e8f9]/20 text-[#67e8f9]'
                        : 'border-slate-600 text-[#94a3b8]'
                    }`}
                  >
                    (Q0.0)
                  </span>
                </div>
              </div>

              {/* Rung 02 */}
              <div className="rounded-xl border border-slate-400/15 bg-[#0b1324] p-3">
                <p className="text-[10px] text-[#94a3b8]">Rung 02 · Optical Sensor Counter</p>
                <div className="mt-2 flex items-center justify-between gap-1.5">
                  <span
                    className={`rounded border px-2 py-1 ${
                      sensorActive
                        ? 'border-[#67e8f9] bg-[#67e8f9]/20 text-[#67e8f9]'
                        : 'border-slate-600 text-[#94a3b8]'
                    }`}
                  >
                    |I0.1|
                  </span>
                  <span className="h-px flex-1 bg-slate-600" />
                  <span
                    className={`rounded border px-2 py-1 ${
                      partsIndexed > 0
                        ? 'border-[#67e8f9]/60 bg-[#67e8f9]/10 text-[#67e8f9]'
                        : 'border-slate-600 text-[#94a3b8]'
                    }`}
                  >
                    CTU C0={partsIndexed}
                  </span>
                </div>
              </div>

              {/* Rung 03 */}
              <div className="rounded-xl border border-slate-400/15 bg-[#0b1324] p-3">
                <p className="text-[10px] text-[#94a3b8]">Rung 03 · Outfeed Gate Solenoid</p>
                <div className="mt-2 flex items-center justify-between gap-1.5">
                  <span
                    className={`rounded border px-2 py-1 ${
                      motorEnergized
                        ? 'border-[#67e8f9]/60 bg-[#67e8f9]/10 text-[#67e8f9]'
                        : 'border-slate-600 text-[#94a3b8]'
                    }`}
                  >
                    |Q0.0|
                  </span>
                  <span className="h-px flex-1 bg-slate-600" />
                  <span
                    className={`rounded border px-2 py-1 ${
                      diverterActive
                        ? 'border-[#67e8f9] bg-[#67e8f9]/20 text-[#67e8f9]'
                        : 'border-slate-600 text-[#94a3b8]'
                    }`}
                  >
                    (Q0.2)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}
