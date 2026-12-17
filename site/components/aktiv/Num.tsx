"use client";

import NumberFlow from "@number-flow/react";
import { useEffect, useState } from "react";

/**
 * Every number that changes on screen goes through here. Digits roll on a spring and fade at the
 * edges instead of clipping (round 1's odometer showed slivers of the next digit).
 */
const spin = { duration: 620, easing: "cubic-bezier(0.23, 1, 0.32, 1)" };
const move = { duration: 520, easing: "cubic-bezier(0.23, 1, 0.32, 1)" };

/**
 * Round 7, speed: a number is plain text until it first changes. The rolling digits are a web component
 * that only paints once JavaScript has run, and the carousel's big chance was the page's largest paint,
 * so Discover waited about 4 s for it. Now the first paint is text; on the first change the component
 * mounts at the old value and rolls to the new one a frame later, so the motion is the same.
 */
function useRoll(value: number) {
  const [live, setLive] = useState(false);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (value === shown) return;
    if (live) { setShown(value); return; }
    setLive(true);
    let b = 0;
    const a = requestAnimationFrame(() => { b = requestAnimationFrame(() => setShown(value)); });
    return () => { cancelAnimationFrame(a); cancelAnimationFrame(b); };
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps
  return { live, shown };
}

const fmt = (v: number, dp: number) => v.toLocaleString("en-NG", { minimumFractionDigits: dp, maximumFractionDigits: dp });

export function Pct({ value, className = "", sign = true }: { value: number; className?: string; sign?: boolean }) {
  const { live, shown } = useRoll(value);
  if (!live) return <span className={className}>{fmt(shown, 0)}{sign ? "%" : ""}</span>;
  return (
    <NumberFlow
      value={shown}
      suffix={sign ? "%" : undefined}
      className={className}
      spinTiming={spin}
      transformTiming={move}
      trend={0}
      willChange
    />
  );
}

export function Naira({ value, dp = 0, className = "" }: { value: number; dp?: number; className?: string }) {
  const { live, shown } = useRoll(value);
  if (!live) return <span className={className}>₦{fmt(shown, dp)}</span>;
  return (
    <NumberFlow
      value={shown}
      prefix="₦"
      locales="en-NG"
      format={{ minimumFractionDigits: dp, maximumFractionDigits: dp }}
      className={className}
      spinTiming={spin}
      transformTiming={move}
      willChange
    />
  );
}

export function Plain({ value, prefix, suffix, dp = 0, className = "" }: { value: number; prefix?: string; suffix?: string; dp?: number; className?: string }) {
  const { live, shown } = useRoll(value);
  if (!live) return <span className={className}>{prefix}{fmt(shown, dp)}{suffix}</span>;
  return (
    <NumberFlow
      value={shown}
      prefix={prefix}
      suffix={suffix}
      locales="en-NG"
      format={{ minimumFractionDigits: dp, maximumFractionDigits: dp }}
      className={className}
      spinTiming={spin}
      transformTiming={move}
    />
  );
}
