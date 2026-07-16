import React from "react";

interface StatsPanelProps {
  poppedCount: number;
  sessionDuration: number;
  combo: number;
  bestCombo: number;
  popsPerMinute: number;
  bestPpm: number;
  allTimePopped: number;
  isDark: boolean;
}

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

const StatsPanel: React.FC<StatsPanelProps> = ({
  poppedCount,
  sessionDuration,
  combo,
  bestCombo,
  popsPerMinute,
  bestPpm,
  allTimePopped,
  isDark,
}) => {
  const label = isDark ? "text-slate-400" : "text-gray-600";
  const sub = isDark ? "text-slate-500" : "text-gray-400";

  const stats: Array<{ value: string; label: string; hint?: string; pulse?: boolean }> = [
    {
      value: poppedCount.toLocaleString(),
      label: "This Session",
      hint: `${allTimePopped.toLocaleString()} all-time`,
    },
    {
      value: formatTime(sessionDuration),
      label: "Session Time",
    },
    {
      value: popsPerMinute.toLocaleString(),
      label: "Pops / Min",
      hint: `best ${bestPpm.toLocaleString()}`,
    },
    {
      value: combo > 1 ? `x${combo}` : "—",
      label: "Combo",
      hint: `best x${bestCombo}`,
      pulse: combo > 1,
    },
  ];

  return (
    <div
      className="backdrop-blur-sm rounded-2xl shadow-lg border border-white/40 p-4 sm:p-6 mb-6 md:mb-8"
      style={{ background: "var(--surface)" }}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div
              className={`text-2xl sm:text-3xl font-bold mb-1 bg-clip-text text-transparent ${
                s.pulse ? "animate-pulse" : ""
              }`}
              style={{
                backgroundImage:
                  "linear-gradient(90deg, var(--accent-from), var(--accent-to))",
              }}
            >
              {s.value}
            </div>
            <div className={`text-xs sm:text-sm ${label}`}>{s.label}</div>
            {s.hint && (
              <div className={`text-[10px] sm:text-xs mt-0.5 ${sub}`}>{s.hint}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsPanel;
