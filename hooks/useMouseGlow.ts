import { useMotionValue } from "framer-motion";
import { useCallback } from "react";

/**
 * 마우스를 따라다니는 glow 위치를 transform(x, y)용 px 값으로 제공한다.
 * left/top(%)으로 움직이면 mousemove마다 layout + paint가 발생하므로 사용하지 않는다.
 *
 * @param size glow 요소의 한 변 길이(px). 커서가 glow 중심에 오도록 보정한다.
 */
export function useMouseGlow<T extends HTMLElement = HTMLElement>(size: number) {
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<T>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      glowX.set(e.clientX - rect.left - size / 2);
      glowY.set(e.clientY - rect.top - size / 2);
    },
    [glowX, glowY, size]
  );

  return { glowX, glowY, handleMouseMove };
}
