"use client";

import { useEffect, useState } from "react";
import { useIsTouchDevice, usePrefersReducedMotion } from "@/lib/hooks/useIsTouchDevice";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

// filter: blur() 대신 radial-gradient로 번짐을 표현 → blur 래스터 비용 없음
const blob = (color: string, alpha: number) =>
  `radial-gradient(circle closest-side, color-mix(in srgb, var(${color}) ${alpha}%, transparent), transparent)`;

export default function ParticleBackground() {
  const isTouch = useIsTouchDevice();
  const reducedMotion = usePrefersReducedMotion();
  const [particles, setParticles] = useState<Particle[]>([]);

  // 디바이스 판별 전(null)에는 아무것도 만들지 않음.
  // 모바일 8개, 데스크톱 18개. 모션 감소 시 비활성.
  const particleCount = isTouch === null || reducedMotion ? 0 : isTouch ? 8 : 18;

  useEffect(() => {
    if (particleCount === 0) {
      setParticles([]);
      return;
    }
    setParticles(
      Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 1.5 + 0.8,
        delay: Math.random() * 12,
        duration: Math.random() * 8 + 8,
      }))
    );
  }, [particleCount]);

  // 판별 전에는 렌더하지 않아 모바일에서 데스크톱용 배경이 잠깐 그려지는 것을 방지
  if (isTouch === null) return null;

  // 기존 blur 반경만큼 박스를 키우고, 키운 만큼 음수 margin으로 보정해 중심 위치를 유지
  const primaryBase = isTouch ? 420 : 700;
  const primarySize = primaryBase + (isTouch ? 120 : 200);
  const primaryOffset = -(primarySize - primaryBase) / 2;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Gradient mesh blobs */}
      <div
        className="particle-blob absolute top-1/3 left-1/2 rounded-full"
        style={{
          width: primarySize,
          height: primarySize,
          marginLeft: primaryOffset,
          marginTop: primaryOffset,
          background: blob("--accent", 10),
        }}
      />
      {!isTouch && (
        <>
          <div
            className="absolute top-1/2 left-1/3 w-[610px] h-[610px] -ml-20 -mt-20 rounded-full"
            style={{
              background: blob("--accent2", 8),
              animation: "blobDrift 14s ease-in-out infinite alternate",
            }}
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-[530px] h-[530px] -mr-[90px] -mb-[90px] rounded-full"
            style={{
              background: blob("--accent", 6),
              animation: "blobDrift 11s ease-in-out infinite alternate-reverse",
            }}
          />
        </>
      )}

      {/* Subtle grid mesh — 데스크톱 전용 (모바일에서 페인트 비용 큼) */}
      {!isTouch && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(color-mix(in srgb, var(--accent) 4%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--accent) 4%, transparent) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      )}

      {/* Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-accent/50"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animation: `particleFloat ${p.duration}s ${p.delay}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
}
