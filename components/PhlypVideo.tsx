"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { liteMode } from "@/lib/perf";

/** The eight steps of the explainer and where each starts (seconds), read from the video itself. */
const chapters: [string, number][] = [
  ["Scan the table code", 4.5], ["Order from the table", 10.5], ["Split the bill", 17], ["Claim your share", 23.5],
  ["Pay through Zest", 30.5], ["Verified on the server", 36.5], ["A receipt you can prove", 43], ["The counter hears it", 49.5],
];

const SRC = {
  wide: { video: "/video/phlyp-explainer.mp4", poster: "/video/phlyp-explainer-poster.webp" },
  tall: { video: "/video/phlyp-explainer-vertical.mp4", poster: "/video/phlyp-explainer-vertical-poster.webp" },
};

/**
 * Phlyp explainer with chapters. Phones get the vertical cut, wider screens the 16:9 one.
 * Nothing downloads until it is needed: it starts (muted, it has no sound) when scrolled into
 * view, on phones too; with data-saver, 2G or reduced motion it waits for a tap.
 * Chapters jump to each step and follow along as it plays.
 */
export default function PhlypVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [tall, setTall] = useState(false);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const v = ref.current!;
    const isTall = window.innerWidth < 768;
    setTall(isTall);
    const auto = !liteMode() && !matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && auto) v.play().catch(() => {});
      else if (!e.isIntersecting) v.pause();
    }, { threshold: 0.5 });
    io.observe(v);

    const onTime = () => {
      let i = -1;
      chapters.forEach(([, t], k) => { if (v.currentTime >= t - 0.6) i = k; });
      setActive(i);
    };
    v.addEventListener("timeupdate", onTime);
    return () => { io.disconnect(); v.removeEventListener("timeupdate", onTime); };
  }, []);

  const jump = (t: number) => {
    const v = ref.current!;
    v.currentTime = t;
    v.play().catch(() => {});
  };

  const src = tall ? SRC.tall : SRC.wide;
  return (
    <div className={`phlyp-video${tall ? " is-tall" : ""}`}>
      <div className="phlyp-video-frame">
        <video ref={ref} src={src.video} poster={src.poster} controls muted playsInline preload="none"
          aria-label="Phlyp explainer: a guest scans a table code, orders, splits the bill, pays through Zest and gets a verified receipt" />
      </div>
      <ol className="phlyp-chapters" aria-label="Jump to a step">
        {chapters.map(([label, t], i) => (
          <li key={label}>
            <button type="button" onClick={() => jump(t)} className={i === active ? "is-active" : ""} aria-current={i === active ? "step" : undefined}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <span className="t">{label}</span>
              <span className="ts">{`0:${String(Math.floor(t)).padStart(2, "0")}`}</span>
              <Icon name="play" />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
