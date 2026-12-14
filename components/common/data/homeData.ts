import type { WhatIDoItem } from "@/types/whatIDo";

export const whatIDo: WhatIDoItem[] = [
  {
    title: "빠르게 뜨는 첫 화면",
    description:
      "Next.js App Router로 서버에서 그릴 화면과 브라우저에서 그릴 화면을 나눕니다. Agriguard는 스마트폰으로 작물을 찍어 진단하는 서비스라 설치형 PWA로 만들었습니다.",
    tags: ["React", "Vue.js", "Spring", "Next.js", "TypeScript", "Vite", "Webpack"],
  },
  {
    title: "필요한 만큼의 움직임",
    description:
      "Framer Motion과 GSAP을 써 봤고, 지금은 프레임이 끊기지 않는지를 먼저 봅니다. 이 사이트도 무거운 배경 효과를 걷어내고 등장 효과를 CSS 애니메이션으로 바꿨습니다.",
    tags: ["Framer Motion", "GSAP", "Tailwind CSS", "Figma"],
  },
  {
    title: "팀이 쓰는 도구",
    description:
      "인크로스에서는 Storybook으로 디자인 시스템 컴포넌트를 만들었습니다. 개인 프로젝트에는 Biome과 Lefthook으로 커밋 전 검사를 걸어 둡니다.",
    tags: ["Storybook", "Biome", "Git", "Lefthook", "VitePress"],
  },
];
