import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Palette, Check } from "lucide-react";
import { themes } from "../lib/themes";

interface HeaderProps {
  themeId: string;
  onThemeChange: (id: string) => void;
  soundOn: boolean;
  onToggleSound: () => void;
  isDark: boolean;
}

const Header: React.FC<HeaderProps> = ({
  themeId,
  onThemeChange,
  soundOn,
  onToggleSound,
  isDark,
}) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close the theme menu on outside click / Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const surface = isDark
    ? "bg-slate-900/70 border-slate-700"
    : "bg-white/80 border-gray-200";
  const text = isDark ? "text-slate-100" : "text-gray-800";
  const btn = isDark
    ? "text-slate-300 hover:bg-slate-800"
    : "text-gray-600 hover:bg-gray-100";

  return (
    <header className={`${surface} backdrop-blur-sm border-b sticky top-0 z-20`}>
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center shadow"
              style={{
                background: `linear-gradient(135deg, var(--accent-from), var(--accent-to))`,
              }}
            >
              <span className="text-white text-sm font-bold">🫧</span>
            </div>
            <span className={`text-lg sm:text-xl font-semibold ${text}`}>
              Bubble&nbsp;Verse&nbsp;Pop
            </span>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            {/* Theme picker */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setOpen((o) => !o)}
                aria-haspopup="menu"
                aria-expanded={open}
                aria-label="Choose a theme"
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${btn}`}
              >
                <Palette size={18} />
                <span className="hidden sm:inline">Themes</span>
              </button>

              {open && (
                <div
                  role="menu"
                  className={`absolute right-0 mt-2 w-44 rounded-xl border shadow-xl p-1.5 ${
                    isDark
                      ? "bg-slate-900 border-slate-700"
                      : "bg-white border-gray-200"
                  }`}
                >
                  {themes.map((t) => {
                    const active = t.id === themeId;
                    return (
                      <button
                        key={t.id}
                        role="menuitemradio"
                        aria-checked={active}
                        onClick={() => {
                          onThemeChange(t.id);
                          setOpen(false);
                        }}
                        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors ${
                          isDark
                            ? "text-slate-200 hover:bg-slate-800"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-black/10 shadow-inner"
                          style={{
                            background: `linear-gradient(135deg, ${t.bubble[0]}, ${t.bubble[3]})`,
                          }}
                        />
                        <span className="flex-1 text-left">
                          {t.emoji} {t.name}
                        </span>
                        {active && <Check size={15} />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Sound toggle */}
            <button
              onClick={onToggleSound}
              aria-pressed={soundOn}
              aria-label={soundOn ? "Mute pop sounds" : "Unmute pop sounds"}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${btn}`}
            >
              {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
              <span className="hidden sm:inline">
                {soundOn ? "Sound" : "Muted"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
