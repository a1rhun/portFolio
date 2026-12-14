"use client";

import { useEffect, useState } from "react";

/**
 * 터치(coarse pointer) 디바이스 여부.
 * 마운트 전(SSR·첫 렌더)에는 판별 불가이므로 `null`을 반환한다.
 * → 무거운 데스크톱 전용 렌더를 하는 곳은 `null`일 때 렌더를 미뤄야 한다.
 */
export function useIsTouchDevice(): boolean | null {
  const [isTouch, setIsTouch] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const update = () => setIsTouch(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isTouch;
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}
