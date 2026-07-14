import { useCallback, useRef } from "react";

/**
 * Synthesises a short, satisfying "pop" using the Web Audio API — no audio
 * files to ship, and every pop is subtly different so it never feels robotic.
 * The AudioContext is created lazily on first pop to respect browser
 * autoplay policies.
 */
export function useSound(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);

  const getCtx = useCallback((): AudioContext | null => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctor) return null;
      ctxRef.current = new Ctor();
    }
    return ctxRef.current;
  }, []);

  const pop = useCallback(
    (pitch = 1) => {
      if (!enabled) return;
      const ctx = getCtx();
      if (!ctx) return;
      if (ctx.state === "suspended") void ctx.resume();

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // A quick downward blip is what sells the "pop".
      const base = 420 * pitch;
      osc.type = "sine";
      osc.frequency.setValueAtTime(base + Math.random() * 120, now);
      osc.frequency.exponentialRampToValueAtTime(base * 0.5, now + 0.09);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.25, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    },
    [enabled, getCtx],
  );

  return { pop };
}
