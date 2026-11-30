"use client";

import React, { useEffect, useRef } from "react";

import { REEL_SLIDES } from "./slides";
import "./atom-reel.css";
import "./theme.css";

/**
 * The A.T.O.M photo reel — five club photographs cut together with WebGL
 * transitions and a film grade.
 *
 * The engine underneath is framework-free and builds its own DOM, so this
 * renders an empty host element and hands it over. React never owns the
 * children, which keeps the two from fighting over the same subtree.
 */
export default function AtomReel({
  slides = REEL_SLIDES,
  mode = "auto",
  holdMs,
  cutMs,
  cycleEffects,
  label,
  sublabel,
  intensity,
  className,
}) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let instance;
    let cancelled = false;

    // Imported here rather than at module scope: the engine touches `window`
    // and `document` the moment it is evaluated, so it must not run on the server.
    void import("./atom-reel.js").then(() => {
      if (cancelled || !window.AtomReel) return;
      instance = window.AtomReel.mount(host, {
        slides,
        mode,
        ...(holdMs !== undefined && { holdMs }),
        ...(cutMs !== undefined && { cutMs }),
        ...(cycleEffects !== undefined && { cycleEffects }),
        ...(label !== undefined && { label }),
        ...(sublabel !== undefined && { sublabel }),
        ...(intensity !== undefined && { intensity }),
      });
    });

    return () => {
      cancelled = true;
      instance?.destroy();
      // destroy() empties the host but leaves the class, attribute and custom
      // property the engine stamped on it; clear just those, so a remount
      // starts clean without touching anything the caller set.
      host.classList.remove("ar-root");
      host.removeAttribute("data-ar-mode");
      host.style.removeProperty("--ar-units");
    };
  }, [slides, mode, holdMs, cutMs, cycleEffects, label, sublabel, intensity]);

  return <div ref={hostRef} className={className} />;
}

export { REEL_SLIDES };
