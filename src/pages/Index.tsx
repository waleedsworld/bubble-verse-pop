import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import BubbleGrid from "../components/BubbleGrid";
import StatsPanel from "../components/StatsPanel";
import Header from "../components/Header";
import { getTheme, darkThemes, defaultThemeId } from "../lib/themes";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useSound } from "../hooks/useSound";

const COMBO_WINDOW_MS = 1200;

const Index = () => {
  // --- persisted preferences ------------------------------------------------
  const [themeId, setThemeId] = useLocalStorage("bvp:theme", defaultThemeId);
  const [soundOn, setSoundOn] = useLocalStorage("bvp:sound", true);

  // --- persisted lifetime stats --------------------------------------------
  const [allTimePopped, setAllTimePopped] = useLocalStorage("bvp:allTime", 0);
  const [bestCombo, setBestCombo] = useLocalStorage("bvp:bestCombo", 0);
  const [bestPpm, setBestPpm] = useLocalStorage("bvp:bestPpm", 0);

  // --- session state --------------------------------------------------------
  const [poppedCount, setPoppedCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [sessionDuration, setSessionDuration] = useState(0);
  const [lastPopTime, setLastPopTime] = useState<number | null>(null);

  const sessionStartRef = useRef(Date.now());
  const lastPopRef = useRef(0);

  const theme = useMemo(() => getTheme(themeId), [themeId]);
  const isDark = darkThemes.has(theme.id);
  const { pop } = useSound(soundOn);

  // Real, always-ticking session clock (the original only advanced on a pop).
  useEffect(() => {
    const t = setInterval(() => {
      setSessionDuration(Math.floor((Date.now() - sessionStartRef.current) / 1000));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  // Apply theme as CSS custom properties on the app root.
  const rootStyle = useMemo(
    () =>
      ({
        background: theme.bg,
        "--bubble-c1": theme.bubble[0],
        "--bubble-c2": theme.bubble[1],
        "--bubble-c3": theme.bubble[2],
        "--bubble-c4": theme.bubble[3],
        "--accent-from": theme.accentFrom,
        "--accent-to": theme.accentTo,
        "--particle": theme.particle,
        "--surface": theme.surface,
      }) as React.CSSProperties,
    [theme],
  );

  const handleBubblePop = useCallback(() => {
    const now = Date.now();
    const withinWindow = now - lastPopRef.current < COMBO_WINDOW_MS;
    lastPopRef.current = now;

    setCombo((prev) => {
      const next = withinWindow ? prev + 1 : 1;
      setBestCombo((b) => (next > b ? next : b));
      // Higher combo -> brighter pitch, capped so it never gets shrill.
      pop(1 + Math.min(next, 12) * 0.05);
      return next;
    });

    setPoppedCount((c) => c + 1);
    setAllTimePopped((a) => a + 1);
    setLastPopTime(now);

    if ("vibrate" in navigator) navigator.vibrate(25);
  }, [pop, setAllTimePopped, setBestCombo]);

  // Combo decays if you stop popping.
  useEffect(() => {
    if (combo === 0) return;
    const t = setTimeout(() => setCombo(0), COMBO_WINDOW_MS);
    return () => clearTimeout(t);
  }, [combo, lastPopTime]);

  // Track best pops-per-minute once there's a meaningful sample.
  const popsPerMinute = useMemo(() => {
    if (sessionDuration < 3) return 0;
    return Math.round((poppedCount / sessionDuration) * 60);
  }, [poppedCount, sessionDuration]);

  useEffect(() => {
    if (popsPerMinute > bestPpm) setBestPpm(popsPerMinute);
  }, [popsPerMinute, bestPpm, setBestPpm]);

  return (
    <div
      className="min-h-screen transition-colors duration-500"
      style={rootStyle}
    >
      <Header
        themeId={themeId}
        onThemeChange={setThemeId}
        soundOn={soundOn}
        onToggleSound={() => setSoundOn((s) => !s)}
        isDark={isDark}
      />

      <main className="container mx-auto px-4 py-6 md:py-8">
        <div className="text-center mb-6 md:mb-8">
          <h1
            className="text-3xl sm:text-4xl md:text-6xl font-bold bg-clip-text text-transparent mb-3 md:mb-4"
            style={{
              backgroundImage: `linear-gradient(90deg, var(--accent-from), var(--accent-to))`,
            }}
          >
            Virtual Bubble Wrap
          </h1>
          <p
            className={`text-base md:text-lg max-w-2xl mx-auto ${
              isDark ? "text-slate-300" : "text-gray-600"
            }`}
          >
            Pop bubbles endlessly for the ultimate stress-relief experience.
            Each bubble regenerates on its own — chase a combo, beat your best,
            and let the little worries pop away.
          </p>
        </div>

        <StatsPanel
          poppedCount={poppedCount}
          sessionDuration={sessionDuration}
          combo={combo}
          bestCombo={bestCombo}
          popsPerMinute={popsPerMinute}
          bestPpm={bestPpm}
          allTimePopped={allTimePopped}
          isDark={isDark}
        />

        <BubbleGrid onBubblePop={handleBubblePop} />

        <p
          className={`text-center text-xs mt-6 ${
            isDark ? "text-slate-400" : "text-gray-400"
          }`}
        >
          Tip: click and drag across the sheet to pop a whole row at once.
        </p>
      </main>
    </div>
  );
};

export default Index;
