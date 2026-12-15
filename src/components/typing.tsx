"use client";

import { useEffect, useState } from "react";

/**
 * Types and deletes a rotating list of words. The first word is rendered on the
 * server, the width is reserved by the longest word, so nothing jumps.
 */
export function Typing({ words, speed = 75, hold = 1800 }: { words: string[]; speed?: number; hold?: number }) {
  const [text, setText] = useState(words[0]);
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0;
    let len = words[0].length;
    let mode: "hold" | "del" | "type" = "hold";
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (mode === "hold") {
        mode = "del";
        t = setTimeout(tick, hold);
      } else if (mode === "del") {
        len -= 1;
        setText(words[w].slice(0, len));
        if (len <= 0) {
          w = (w + 1) % words.length;
          mode = "type";
          t = setTimeout(tick, 260);
        } else t = setTimeout(tick, speed / 2);
      } else {
        len += 1;
        setText(words[w].slice(0, len));
        if (len >= words[w].length) {
          mode = "hold";
          tick();
        } else t = setTimeout(tick, speed);
      }
    };
    tick();
    return () => clearTimeout(t);
  }, [words, speed, hold]);

  return (
    <span className="relative inline-block whitespace-pre align-bottom">
      <span aria-hidden="true" className="invisible">{longest}</span>
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true" className="absolute left-0 top-0">
        {text}
        <span className="caret ml-[0.04em] inline-block h-[0.82em] w-[0.07em] translate-y-[0.06em] bg-current align-baseline" />
      </span>
    </span>
  );
}
