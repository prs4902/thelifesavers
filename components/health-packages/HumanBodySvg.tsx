"use client";

import Image from "next/image";
import type { KeyboardEvent } from "react";
import { BODY_ORGAN_TESTS, type OrganId } from "@/data/bodyTests";

interface HumanBodySvgProps {
  selectedId: OrganId;
  hoveredId: OrganId | null;
  matchingIds: Set<OrganId>;
  onSelect: (id: OrganId) => void;
  onHover: (id: OrganId | null) => void;
  className?: string;
}

export function HumanBodySvg({
  selectedId,
  hoveredId,
  matchingIds,
  onSelect,
  onHover,
  className,
}: HumanBodySvgProps) {
  const handleKeyDown = (e: KeyboardEvent<SVGGElement>, id: OrganId) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(id);
    }
  };

  return (
    <div className={`relative select-none ${className ?? ""}`}>
      {/* Soft dark-mode atmospheric glow behind the translucent anatomical render */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 72% at 50% 42%, rgba(56, 189, 248, 0.16), rgba(230, 244, 234, 0.06) 46%, transparent 74%)",
        }}
      />

      <Image
        src="/images/human-body-anatomy.png"
        alt="Anatomical human body diagram highlighting internal organs for diagnostic testing"
        width={682}
        height={1024}
        priority
        draggable={false}
        className="pointer-events-none relative h-full w-full object-contain"
        style={{
          filter:
            "drop-shadow(0 0 26px rgba(56, 189, 248, 0.22)) contrast(1.03) brightness(0.96)",
        }}
      />

      {/* Interactive pixel-reticle organ overlay aligned to 452 x 680 space */}
      <svg
        viewBox="0 0 452 680"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full"
        role="group"
        aria-label="Interactive organ hotspots on human anatomy"
      >
        {BODY_ORGAN_TESTS.map((item) => {
          const [ax, ay] = item.svgAnchor;
          const active = selectedId === item.id || hoveredId === item.id;
          const matched = matchingIds.has(item.id);

          return (
            <g
              key={item.id}
              role="button"
              tabIndex={0}
              aria-label={`${item.organ} — ${item.testTitle}`}
              aria-pressed={selectedId === item.id}
              onClick={() => onSelect(item.id)}
              onMouseEnter={() => onHover(item.id)}
              onMouseLeave={() => onHover(null)}
              onKeyDown={(e) => handleKeyDown(e, item.id)}
              className="cursor-pointer outline-none"
            >
              {/* Generous invisible hit area */}
              <circle cx={ax} cy={ay} r="18" fill="transparent" />

              {/* Soft organ spotlight when hovered or selected */}
              {active && (
                <circle
                  cx={ax}
                  cy={ay}
                  r="16"
                  fill={item.accentColor}
                  fillOpacity="0.18"
                />
              )}

              {/* Pixel-square target reticle */}
              {active && (
                <rect
                  x={ax - 7.5}
                  y={ay - 7.5}
                  width="15"
                  height="15"
                  rx="1"
                  stroke="#E6F4EA"
                  strokeWidth="1.25"
                  fill="rgba(31, 35, 38, 0.45)"
                />
              )}

              <rect
                x={ax - 3}
                y={ay - 3}
                width="6"
                height="6"
                fill={
                  active ? "#FFFFFF" : matched ? "#E6F4EA" : "rgba(148, 163, 184, 0.6)"
                }
                stroke="rgba(31, 35, 38, 0.75)"
                strokeWidth="0.8"
                opacity={active ? 1 : matched ? 0.92 : 0.4}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
